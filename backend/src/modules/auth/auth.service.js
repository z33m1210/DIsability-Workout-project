const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const config = require('../../config');
const { prisma } = require('../../database/prisma');
const { AppError } = require('../../middleware/errorHandler');

class AuthService {
  async register({ email, password, name }) {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new AppError('Email already registered.', 409);

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email, passwordHash, name },
      select: { id: true, email: true, name: true, role: true, fitnessLevel: true },
    });

    const tokens = await this.generateTokens(user.id);
    return { user, ...tokens };
  }

  async login({ email, password }, ip, userAgent) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || user.isDeleted) throw new AppError('Invalid email or password.', 401);

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) throw new AppError('Invalid email or password.', 401);

    const tokens = await this.generateTokens(user.id, ip, userAgent);
    return {
      user: { id: user.id, email: user.email, name: user.name, role: user.role, fitnessLevel: user.fitnessLevel },
      ...tokens,
    };
  }

  async refresh(refreshToken) {
    let decoded;
    try {
      decoded = jwt.verify(refreshToken, config.jwt.refreshSecret);
    } catch {
      throw new AppError('Invalid or expired refresh token.', 401);
    }

    const tokenHash = this.hashToken(refreshToken);
    const session = await prisma.session.findFirst({
      where: { userId: decoded.userId, refreshTokenHash: tokenHash },
    });

    if (!session || session.expiresAt < new Date()) {
      throw new AppError('Session expired. Please login again.', 401);
    }

    // Rotate: delete old session
    await prisma.session.delete({ where: { id: session.id } });

    const tokens = await this.generateTokens(decoded.userId);
    return tokens;
  }

  async logout(refreshToken) {
    if (!refreshToken) return;
    const tokenHash = this.hashToken(refreshToken);
    await prisma.session.deleteMany({ where: { refreshTokenHash: tokenHash } }).catch(() => {});
  }

  async forgotPassword(email) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return; // Don't reveal if email exists

    const resetToken = jwt.sign({ userId: user.id, purpose: 'reset' }, config.jwt.secret, { expiresIn: '1h' });
    // In production, send email via SendGrid. For now, return token directly.
    return { message: 'If the email exists, a reset link has been sent.', resetToken };
  }

  async resetPassword(token, newPassword) {
    let decoded;
    try {
      decoded = jwt.verify(token, config.jwt.secret);
    } catch {
      throw new AppError('Invalid or expired reset token.', 400);
    }

    if (decoded.purpose !== 'reset') throw new AppError('Invalid token.', 400);

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await prisma.user.update({
      where: { id: decoded.userId },
      data: { passwordHash },
    });

    // Invalidate all sessions
    await prisma.session.deleteMany({ where: { userId: decoded.userId } });
    return { message: 'Password reset successfully.' };
  }

  async generateTokens(userId, ip, userAgent) {
    const accessToken = jwt.sign({ userId }, config.jwt.secret, { expiresIn: config.jwt.expiresIn });
    const refreshToken = jwt.sign({ userId }, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshExpiresIn });

    const tokenHash = this.hashToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await prisma.session.create({
      data: { userId, refreshTokenHash: tokenHash, expiresAt, ipAddress: ip || null, userAgent: userAgent || null },
    });

    return { accessToken, refreshToken };
  }

  hashToken(token) {
    return crypto.createHash('sha256').update(token).digest('hex');
  }
}

module.exports = new AuthService();

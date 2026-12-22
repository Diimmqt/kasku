import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  ForbiddenException,
  HttpException,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';

/**
 * Redirects browser-initiated Google OAuth callback denials/failures back to
 * the frontend login page while preserving strict 403/503 JSON error responses.
 */
@Catch(HttpException)
export class GoogleOAuthCallbackExceptionFilter implements ExceptionFilter {
  constructor(private readonly configService: ConfigService) {}

  catch(exception: HttpException, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    if (
      exception instanceof ForbiddenException ||
      exception instanceof ServiceUnavailableException
    ) {
      response.status(status).json({
        success: false,
        statusCode: status,
        error: exception.name,
        message: exception.message,
        timestamp: new Date().toISOString(),
        path: request.url,
      });
      return;
    }

    const rawFrontendUrls =
      this.configService.get<string>('FRONTEND_URL') ?? 'http://localhost:5173';
    const frontendOrigin = rawFrontendUrls
      .split(',')[0]
      .trim()
      .replace(/\/+$/, '');

    const queryError =
      typeof request.query?.error === 'string' && request.query.error.trim()
        ? request.query.error.trim()
        : null;
    const errorCode =
      queryError ??
      (exception.message.toLowerCase().includes('terverifikasi')
        ? 'email_unverified'
        : 'oauth_failed');

    response.redirect(
      `${frontendOrigin}/login?oauthError=${encodeURIComponent(errorCode)}`,
    );
  }
}

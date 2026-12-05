import { All, Controller, HttpCode, Req } from '@nestjs/common';
import { NcRequest } from 'nocodb-sdk';

const NOT_FOUND_PATH_PREFIX = '/api/v3/{*path}';

@Controller()
export class NotFoundV3Controller {
  @All(NOT_FOUND_PATH_PREFIX)
  @HttpCode(404)
  async notFoundV3(@Req() req: NcRequest) {
    return {
      error: 'NOT_FOUND',
      message: `Cannot ${req.method} ${req.path}`,
    };
  }
}

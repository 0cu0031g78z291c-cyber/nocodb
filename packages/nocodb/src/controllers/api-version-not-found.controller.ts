import { All, Controller, HttpCode, Param, Req } from '@nestjs/common';
import { NcRequest } from 'nocodb-sdk';
import { NcError } from 'src/helpers/catchError';

const V1_PATH_PREFIX = '/api/v1/{*path}';
const V2_PATH_PREFIX = '/api/v2/{*path}';
const NOT_FOUND_PATH_PREFIX = '/api/v:apiVersion(\\d+)/*';

@Controller()
export class ApiVersionNotFoundController {
  @All([V1_PATH_PREFIX, V2_PATH_PREFIX])
  @HttpCode(404)
  async apiVersion1And2NotFound(@Req() req: NcRequest) {
    NcError.notFound(`Cannot ${req.method} ${req.path}`);
  }

  @All(NOT_FOUND_PATH_PREFIX)
  @HttpCode(404)
  async apiVersionNotFound(@Req() req: NcRequest, @Param('apiVersion') apiVersion: string) {
    if (!/^\\d+$/.test(apiVersion)) {
      NcError.notFound(`Cannot ${req.method} ${req.path}`);
    }
    return {
      error: 'INVALID_API_VERSION',
      message: `API version unsupported`,
    };
  }
}

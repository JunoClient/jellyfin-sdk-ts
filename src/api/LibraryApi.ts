// NOTE: LibraryApi is incomplete

import { BaseApi } from "./BaseApi";
import { RequestBuilder } from "../RequestBuilder";

export class LibraryApi extends BaseApi {
  /**
   * Starts a scan of the library to refresh its contents.
   *
   * @returns {Promise<void>} A request that completes when the scan has been
   *                          started.
   */
  public refreshLibrary() {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Library/Refresh")
      .build();
  }
}

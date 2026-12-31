// NOTE: ImageApi is incomplete

import { BaseApi } from "./BaseApi";
import { RequestBuilder } from "../RequestBuilder";

import type {
  GetUserImageParameters,
  ImageRequestParameters,
  ImageType,
} from "../models";

export class ImageApi extends BaseApi {
  /**
   * Fetch a user's primary image.
   *
   * @param userId      - The ID of the user.
   * @param parameters  - Optional cache tag and output image format.
   * @returns {Promise<Blob>} A promise that resolves to the user's profile
   *                          image.
   */
  public getUserImage(userId: string, parameters?: GetUserImageParameters) {
    const { tag, format } = parameters ?? {};
    return new RequestBuilder<Blob>(this.configuration)
      .withEndpoint("/UserImage")
      .withParameters({ userId, tag, format })
      .build();
  }

  /**
   * Fetch an item's image based on the specified type.
   *
   * @param itemId      - The ID of the item (Movie, Series, Episode, etc.).
   * @param imageType   - The type of image to retrieve (e.g., 'Primary',
   *                    'Backdrop', 'Logo', 'Thumb').
   * @param parameters  - Optional scaling and formatting parameters.
   * @returns {Promise<Blob>} A promise that resolves to the item's image.
   */
  public getItemImage(
    itemId: string,
    imageType: ImageType,
    parameters?: ImageRequestParameters,
  ) {
    return new RequestBuilder<Blob>(this.configuration)
      .withEndpoint(`/Items/${itemId}/Images/${imageType}`)
      .withParameters(parameters)
      .build();
  }
}

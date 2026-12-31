// NOTE: ShowsApi is incomplete

import { BaseApi } from "./BaseApi";
import { RequestBuilder } from "../RequestBuilder";

import type {
  BaseItemDto,
  GetEpisodesParameters,
  GetNextUpParameters,
  GetSeasonsParameters,
  GetUpcomingEpisodesParameters,
} from "../models";
import type { ItemsResponse } from "../models/Shared";

export class ShowsApi extends BaseApi {
  /**
   * Gets all episodes for a specific series.
   *
   * @param seriesId
   * The ID of the series.
   * @param parameters
   * Optional query parameters.
   * @returns {Promise<ItemsResponse<BaseItemDto>>}
   * A list of episodes.
   */
  public getEpisodes(seriesId: string, parameters?: GetEpisodesParameters) {
    return new RequestBuilder<ItemsResponse<BaseItemDto>>(this.configuration)
      .withEndpoint(`/Shows/${seriesId}/Episodes`)
      .withParameters(parameters ?? {})
      .build();
  }

  /**
   * Gets all seasons for a specific series.
   *
   * @param seriesId
   * The ID of the series.
   * @param parameters
   * Optional query parameters.
   * @returns {Promise<ItemsResponse<BaseItemDto>>}
   * A list of seasons.
   */
  public getSeasons(seriesId: string, parameters?: GetSeasonsParameters) {
    return new RequestBuilder<ItemsResponse<BaseItemDto>>(this.configuration)
      .withEndpoint(`/Shows/${seriesId}/Seasons`)
      .withParameters(parameters ?? {})
      .build();
  }

  /**
   * Gets the "Next Up" episodes for the current user.
   *
   * @param parameters
   * Optional query parameters (e.g., UserId, Limit).
   * @returns {Promise<ItemsResponse<BaseItemDto>>}
   * A list of next-up episodes.
   */
  public getNextUp(parameters?: GetNextUpParameters) {
    return new RequestBuilder<ItemsResponse<BaseItemDto>>(this.configuration)
      .withEndpoint(`/Shows/NextUp`)
      .withParameters(parameters ?? {})
      .build();
  }

  /**
   * Gets a list of upcoming episodes for the current user.
   *
   * @param parameters
   * Optional query parameters.
   * @returns {Promise<ItemsResponse<BaseItemDto>>}
   * A list of upcoming episodes.
   */
  public getUpcomingEpisodes(parameters?: GetUpcomingEpisodesParameters) {
    return new RequestBuilder<ItemsResponse<BaseItemDto>>(this.configuration)
      .withEndpoint(`/Shows/Upcoming`)
      .withParameters(parameters ?? {})
      .build();
  }
}

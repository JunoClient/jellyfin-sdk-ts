// NOTE: SessionApi is incomplete

import { BaseApi } from "./BaseApi";
import { RequestBuilder } from "../RequestBuilder";

import type {
  PlaybackProgressInfo,
  PlaybackStartInfo,
  PlaybackStopInfo,
} from "../models";

export class SessionApi extends BaseApi {
  /**
   * Reports that playback has started.
   *
   * @param parameters  - The playback start configuration and item metadata.
   * @returns {Promise<void>} A promise that resolves when the report is
   *                          processed.
   */
  public reportPlaybackStart(parameters: PlaybackStartInfo) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Sessions/Playing")
      .withBody(parameters)
      .build();
  }

  /**
   * Pings the server to keep a playback session active.
   *
   * @param playSessionId  - The unique identifier for the current play
   *                       session.
   * @returns {Promise<void>} A promise that resolves when the ping is
   *                          processed.
   */
  public pingPlaybackSession(playSessionId: string) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Sessions/Playing/Ping")
      .withParameters({ playSessionId })
      .build();
  }

  /**
   * Reports the current progress of a playback session.
   *
   * @param parameters  - The current playback progress.
   * @returns {Promise<void>} A promise that resolves when the report is
   *                          processed.
   */
  public reportPlaybackProgress(parameters: PlaybackProgressInfo) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Sessions/Playing/Progress")
      .withBody(parameters)
      .build();
  }

  /**
   * Reports that playback has stopped.
   *
   * @param parameters  - The final playback state and termination reason.
   * @returns {Promise<void>} A promise that resolves when the report is
   *                          processed.
   */
  public reportPlaybackStopped(parameters: PlaybackStopInfo) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Sessions/Playing/Stopped")
      .withBody(parameters)
      .withKeepalive()
      .build();
  }

  /**
   * Reports that the current session has ended. This endpoint is used to log
   * out the current user and invalidate the active authentication token on the
   * server.
   *
   * @returns {Promise<void>} A promise that resolves when the logout request
   *                          is successfully processed.
   */
  public reportSessionEnded() {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Sessions/Logout")
      .build();
  }
}

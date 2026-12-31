// NOTE: AuthApi is incomplete

import { BaseApi } from "./BaseApi";
import { RequestBuilder } from "../RequestBuilder";

import type { AuthenticationInfo, AuthenticationResult } from "../models";
import type { ItemsResponse } from "../models/Shared";

export class AuthenticationApi extends BaseApi {
  /**
   * Gets all API keys registered with the server.
   *
   * @returns {Promise<ItemsResponse<AuthenticationInfo>>}
   * A paginated list of authentication information for the registered API keys.
   */
  public getKeys() {
    return new RequestBuilder<ItemsResponse<AuthenticationInfo>>(
      this.configuration,
    )
      .withEndpoint("/Auth/Keys")
      .build();
  }

  /**
   * Creates a new API key for an application.
   *
   * @param app  - The name of the application requesting the API key.
   * @returns {Promise<void>} A promise that resolves when the API key is
   *                          created.
   */
  public createKey(app: string) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Auth/Keys")
      .withParameters({ app })
      .build();
  }

  /**
   * Deletes an API key from the server.
   *
   * @param key  - The API key to delete.
   * @returns {Promise<void>} A promise that resolves when the API key is
   *                          deleted.
   */
  public revokeKey(key: string) {
    return new RequestBuilder<void>(this.configuration)
      .withMethod("DELETE")
      .withEndpoint(`/Auth/Keys/${key}`)
      .build();
  }

  /**
   * Authenticates a user by username and password.
   *
   * This is the primary login method. On success, it returns an
   * `AuthenticationResult` which includes the `AccessToken`. This token must be
   * used in the `Authorization` header for all future API calls.
   *
   * @param username
   * - The username of the user.
   * @param password
   * - The password of the user.
   * @returns {Promise<AuthenticationResult>}
   * The authentication result containing the user profile and session token.
   */
  public authenticateUserByName(username: string, password: string) {
    return new RequestBuilder<AuthenticationResult>(this.configuration)
      .withMethod("POST")
      .withEndpoint("/Users/AuthenticateByName")
      .withBody({ Username: username, Pw: password })
      .build();
  }
}

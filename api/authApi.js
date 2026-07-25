class AuthApi {

    constructor(apiClient) {
        this.apiClient = apiClient;
    }

    async signup(data) {
        return await this.apiClient.post("/auth/signup", data);
    }

    async login(data) {
        return await this.apiClient.post("/auth/signin", data);
    }

}

module.exports = AuthApi;
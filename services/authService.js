class AuthService {

    constructor(authApi) {
        this.authApi = authApi;
    }

    async signup(user) {
        return await this.authApi.signup(user);
    }

    async login(credentials) {
        return await this.authApi.login(credentials);
    }
}

module.exports = AuthService;
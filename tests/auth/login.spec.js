
const ApiClient = require('../../utils/apiClient');
const AuthApi = require('../../api/authApi');
const authData = require('../../test-data/auth.json');
const AuthService = require('../../services/authService');

const { test, expect } = require('../../fixtures/baseFixture');

test("User should login successfully", async ({authService}) => {

    const response = await authService.login(authData.login);

    expect(response.status()).toBe(200);

});
const base = require('@playwright/test');
const ApiClient = require('../utils/apiClient');
const AuthApi = require('../api/authApi');
const AuthService = require('../services/authService');
console.log(require.resolve('../services/authService'));

exports.test = base.test.extend({

    

    apiClient: async({},use)=>{
        const apiClient = new ApiClient("http://54.89.39.105:8000");
        await apiClient.init();

        await use(apiClient)
    },

    authService: async ({apiClient }, use) => {

        const authApi = new AuthApi(apiClient);
     

        const authService = new AuthService(authApi);
        await use(authService);

    },

});

exports.expect = base.expect;
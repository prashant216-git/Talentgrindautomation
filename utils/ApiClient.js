const { request } = require('@playwright/test');

class ApiClient {

    constructor(baseURL) {
        this.baseURL = baseURL;
        this.apiContext = null;
    }

    async init() {
        this.apiContext = await request.newContext({
            baseURL: this.baseURL,
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
    }

    async get(endpoint, options = {}) {
        return await this.apiContext.get(endpoint, options);
    }

    async post(endpoint, payload, options = {}) {

        console.log(endpoint)
        console.log(payload)
        return await this.apiContext.post(endpoint, {
            data: payload,
            ...options
        });
    }

    async put(endpoint, payload, options = {}) {
        return await this.apiContext.put(endpoint, {
            data: payload,
            ...options
        });
    }

    async delete(endpoint, options = {}) {
        return await this.apiContext.delete(endpoint, options);
    }
}

module.exports = ApiClient;
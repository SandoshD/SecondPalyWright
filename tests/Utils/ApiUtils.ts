import { APIRequestContext } from "@playwright/test";

class ApiUtils{

    private apiContext: APIRequestContext;
    private payload: any;


    constructor(apiContext: APIRequestContext,payload: any){
        this.apiContext = apiContext;
        this.payload = payload;
    }

private async generateToken(){

    const loginresponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
        {
            data: this.payload,
        }
    )
    const loginresponseJson = await loginresponse.json();
    const token = loginresponseJson.token;
    return token;

}

async createOrder(orderPayload: any){
        let response : any = {};
        response.token = await this.generateToken();
        const orderCreationResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
            {
                headers:{
                    'Authorization':response.token,
                    'content-type':'application/json'
                },
                data:orderPayload
            }
        )
        const orderCreationResponseJson = await orderCreationResponse.json();
        response.orderId = orderCreationResponseJson.orders[0];
        return response;
}

}

export default ApiUtils;
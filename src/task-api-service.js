import ApiService from "./framerwork/view/api-service.js";


const Method = {
    GET: 'GET',
    PUT: 'PUT',
    POST: 'POST',
    DELETE: 'DELETE',
};


export default class TasksApiService extends ApiService {
    get tasks() {
        return this._load({url: 'tickets'})
            .then(ApiService.parseResponse);
    }

    async addTicket(ticket) {
        const response = await this._load({
            url: 'tickets',
            method: Method.POST,
            body: JSON.stringify(ticket),
            headers: new Headers({
                'Content-Type': 'application/json'
            })
        });
        return ApiService.parseResponse(response);
    }
    async updateTicket(ticket) {
        const response = await this._load({
            url: `tickets/${ticket.id}`,
            method: Method.PUT,
            body: JSON.stringify(ticket),
            headers: new Headers({'Content-Type': 'application/json'}),
        });


        const parsedResponse = await ApiService.parseResponse(response);


        return parsedResponse;
    }

    async deleteTicket(ticketId) {
        const response = await this._load({
            url: `tickets/${ticketId}`,
            method: Method.DELETE,
        });
        return response.ok;
    }

}

import TicketListComponent from "./view/ticket-list-component.js";
import TicketPresenter from "./presenter/ticket-presenter.js";
import TicketModel from "./model/ticket-model.js";
import HeaderComponent from "./view/header-component.js";
import AddTicketComponent from "./view/add-ticket-component.js";
import {render, RenderPosition} from "./framerwork/render.js";
import TasksApiService from "./task-api-service.js";

const END_POINT="https://6931ff6e11a8738467d135b7.mockapi.io"

const body = document.body;
const header = document.createElement('header');
body.appendChild(header);

const mainContainer = document.createElement('div');
mainContainer.className = 'container';
body.appendChild(mainContainer);

const mainContent = document.createElement('div');
mainContent.className = 'main-content';
mainContainer.appendChild(mainContent);

const sidebar = document.createElement('aside');
sidebar.className = 'sidebar';
mainContent.appendChild(sidebar);

const content = document.createElement('main');
content.className = 'content';
mainContent.appendChild(content);

const headerComponent = new HeaderComponent();
render(headerComponent, header);

const ticketModel = new TicketModel(new TasksApiService(END_POINT));
const ticketListComponent = new TicketListComponent();

const ticketPresenter = new TicketPresenter(ticketModel, ticketListComponent, content);

const addTicketComponent = new AddTicketComponent(handlerAddTicket);
render(addTicketComponent, content, RenderPosition.AFTERBEGIN);

ticketPresenter.init(sidebar);

function handlerAddTicket(formData) {
    ticketPresenter.createTicket(formData.title, formData.description, formData.phone, formData.priority);
}
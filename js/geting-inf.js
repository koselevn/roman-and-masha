const path = window.location.pathname;
const lastSegment = path.split("/").filter(Boolean).pop();

let services = JSON.parse(sessionStorage.getItem("services")) || [];

if (!services.includes(lastSegment)) {
    services.push(lastSegment);
}

sessionStorage.setItem("services", JSON.stringify(services));

// console.log("Страницы пользователя:", services);
const appName = "A Counter that Counts how many it Counted";

let counter = 0;

const showMessage = () => {
        counter++;
        console.log(`${appName} - Counter: ${counter}`);

};

showMessage();
showMessage();
showMessage();
showMessage();
showMessage();
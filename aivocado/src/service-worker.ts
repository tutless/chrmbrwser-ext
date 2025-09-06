
chrome.runtime.onMessage.addListener((message:{action:string}, _sender, sendResponse) => {

    if(message.action === "getLoggedUserProfile") {
        chrome.storage.local.get('loggedUser', (result) => {
            sendResponse({userProfile: result.loggedUser});
        });
        return true; // Indicate that we will send a response asynchronously
    }
})
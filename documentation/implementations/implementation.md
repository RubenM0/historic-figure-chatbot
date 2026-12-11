# Implementation documentation

### **Image files are within this directory**

## Frontend, backend and integration 

Vite with React was used in the frontend as it is a modern tool with instant server starting, required features already installed such as JSX and CSS and very easy to set up and work with (Vite, n.d.). This makes starting and working on the frontend quicker and easier with testing being quicker as well. 

The React frontend runs the chat and composer elements of the bot, as well as handing reactions, chat history and the settings. When a user sends a message, the app displays the entry in the chat window and sends the message to the backend, while displaying the thinking image. It then appends the response and triggers a reaction based on that response. This could be “happy” for standard replies, “angry” for unrecognised questions or “raging” for a salad or weakness mention. The portrait then returns to idle. Conversations are automatically saved in localStorage under "historic-chats" (up to 20 chats) with schema validation, and users can reload, delete, or clear saved chats as well as export or import them as JSON files. The front end also handles the settings menu, including the contrast, themes, and fonts size. index.css is used for universal styling, the contains the colours for each of the themes and the font used across the site. 

The lighting for the scene is handled in App.css. An Alpha mask image highlighting the bright points of the image is used to selectively add a flicker to parts of the image, along with a "flame" that sits over the flame on the background. This adds a gradient to that area of the image that stretches and brightens on a loop. 

Express was used in the backend as it is the most common web framework that works with Node.js. It was used to create the logic to pass messages from the user to the chatbot that reads them to determine the response. Messages and their values are stored within a JSON file on the backend with words having a weight value assigned to them and if the user’s message has words that are mostly linked to a certain topic (e.g. “how old are you?” Links to the user wanting to know the age of the historic figure) then the chatbot will output the sentence about their age. No LLM APIs were connected to the backend to create dynamic responses. 

The backend function is shown in the screenshot below showing the logic behind scoring words and finding which topic the user is trying to talk about: 


Figure 6 – Initial function giving weight to input questions

| Figure 6 |
|:---:|
| ![Figure 6 – Initial function giving weight to input questions](figure6.png) | 

Another core part of the chatbot was making sure spelling mistakes and slight misinputs were accounted for and would be corrected rather than the chatbot defaulting to a “I don’t understand your request” message. The solution was to either use Ollama or Fuse.js. Ollama is a local AI that can analyse a user's message, give generated responses, and do spelling checks; however, it requires at least decent hardware and can get gigabytes in terms of storage. Fuse.js solely does fuzzy search, is tiny in download size, and is much easier to set up. 

Fuse.js was used as outputs are already predetermined, and the main requirement was to have a form of spell checking which Fuse.js provides by using fuzzy searching. The accuracy of the fuzzy search can also be adjusted so higher or lower accuracies can be taken, and values were tested which is shown in the testing section. The dataset is also below fifty entries which is perfect for fuzzy searching as it does not have to look through a lot and so will not cause delays. 

These are the improved response functions with Fuse.js and fuzzy searching, showing how the frontend receives and displays the message: 


Figure 7 & 8 – Finished function giving weight to input questions, with returning chats and fallback responses

| Figure 7 | Figure 8 |
|:---:|:---:|
| ![Figure 7 – Finished function giving weight to input questions, with returning chats and fallback responses](figure7.png) | ![Figure 8 – Frontend receiving and displaying the reply](figure8.png) | 

User accessibility settings (i.e., dark/light mode, high contrast mode and text size changing) sit on the frontend as they are only visual changes and could also be saved on the frontend using a web storage API. 

The two ways to save user settings and chats that were discussed were using cookies or the web storage API localStorage. The API method was used as data that needs to be stored, such as saved chats, is only frontend-oriented meaning chat history stays in the browser and so cookies would be a hinderance. The only other usage of API is with POST in api/chat and the API sits on port 3000 which is called by the browser. 

  

Chats can be saved and imported by downloading and uploading a JSON file containing the conversations. Saving on the browser is done automatically after the chatbot responds to a message to allow for users to change conversations and resume them without needing to save and import them. If the user imports a saved chat, it creates a new chat without deleting the previous one. Manually saving also only downloads as “ceasar-chat.json”. Importing checks a JSON file to see if it fits the criteria to be a saved chat and checks whose messages were from the bot or user. The checks include the version and the name of the figure. If the file does not fit, it is rejected. It also refuses to import if the chat history is at twenty. 

  

Figure 9, 10 & 11 – Implementing saving and downloading chats

![Figure 9 – Import check](figure9.png)

![Figure 10 – Automatic save](figure10.png)

![Figure 11 – Download](figure11.png) 

 

This leads to a conclusion on how the chatbot works. When a user types a message, it is sent to the backend that then checks the JSON file containing all the possible messages that can be sent back whilst also doing a fuzzy search to see if any errors or spelling mistakes exist within the message and links them to the correct word if within scope. Then checks are done to see if the weights added up from the user message match a certain sentence ID. The message ID scoring the highest will then be sent back as the response from the chatbot. A minimum score is required from the addition of weights so if the user message could not gain a high enough score, a random response based saying the chatbot did not understand the question. 

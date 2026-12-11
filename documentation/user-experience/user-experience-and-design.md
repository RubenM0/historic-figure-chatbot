# Inital Ideas

## Ghost Caesar

Our first idea was to have Caesar as a Ghost who would speak about the past and would know every event within his life inlcuding his death, However we decided to scrap this idea over for what the chatbot has now which is the Statue coming to life Caesar which knows most oh his life as it was felt this was more fun.

## Statue Caesar

As stated before the other idea we had was to make Caesar a statue which would come to life when the user asked a question. This version of Caesar would know most of his events life apart from his death and events that happened after.

## Caesar answering first

In the very early stages of Caesar's idea, there was an early of idea that Caesar would greet the user first, then the user would be given two ways to respond. However, it was felt this would be too restricting for the user so it was scrapped, but the idea of the user having two questions was reworked into the user have two optional starter questions or the option of inputting their own question in.


## User journey

To help with requirements and with the design a simple user journey of how the user would work through the chat was made. While not in-depth, it did help give us some rough idea's for design and a few requirements that developers may miss out whilst users would point out.

| ![Architecture Diagram](Images/User_UI_pictures/User%20Journey.png)


# Designs

## Architecture Diagram

To gain some insights on how our chatbot would work, we made an architecture diagram which would show how the frontend would connect to the backend and how the chatbot would know what to respond with and where those responses were stored. It also would show how user data and accessiblity features for the user would be stored.

| ![Architecture Diagram](Images/User_UI_pictures/Architecture%20diagram.png) 

The architecture design we decided to follow was a React frontend with an Express backend, which was done since it separates the UI from the application logic, and it allows each side to be developed and tested separately. In doing this, there was a trade-off in which both sides needed to communicate through an API, which did add some setup compared to using a combined application. However, the team felt this benefited the maintainability more and allowed for better teamwork.

Within the frontend, it was decided to use React with some reusable components. This was done because splitting the UI up would allow for the code to be easier to maintain and would allow for changes to be made to a specific component without risking breaking other components.

The backend is built with Node.js and Express which allows for JavaScript to be used on both ends. This means the team can work in the same language, which helps to keep the codebase consistent. With Express being lightweight, it makes it simpler to define the API routes, for example a route which would receive a user’s question and return with the best matching response within a JSON file, the chatbot’s responses and the data for its persona. By doing this, it does separate the data from the application logic, so more responses could be added, or responses could be edited without changing code. 

It was decided that the user data will be stored using local storage, which is a web storage API. It was decided that this was the best way to store user data because it does not require any user accounts which helps keep the backend simpler, it also stays around after the browser is closed, which means the saved data is around when the chatbot is next opened. However, by doing this, the data is tied onto a single device, so the data cannot be retrieved on a separate device. Our solution to this was to allow the user to download the conversation with the chat and allow an option for them to import said conversation if the user wanted to.


## Inital User Interface Designs

Before making some in-depth wireframes, some drafts were made to grasp an idea of how the User Interface should be

| Rough design 1 | Rough design 2 |
|:---:|:---:|
| ![Rough design 1](Images/User_UI_pictures/rough%20design%201.png) | ![Rough Design 2](Images/User_UI_pictures/rough%20design%202.png) |

As a team, we looked at both designed and like elements from both of them, so it was decided to try and combine the best elements from both for our final design. We also tried moving some elements around which lead to 5 different wireframe designs. After inspections on all wireframes, we decided that Final Wireframe was the best design choice to follow.


| Wireframe 1 | Wireframe 2 |
|:---:|:---:|
| ![Wireframe 1](Images/User_UI_pictures/Wireframe%201.png) | ![Wireframe 2](Images/User_UI_pictures/Wireframe%202.png) |

| Wireframe 3 | Wireframe 4 |
|:---:|:---:|
| ![Wireframe 3](Images/User_UI_pictures/Wireframe%203.png) | ![Wireframe 4](Images/User_UI_pictures/Wireframe%204.png) |

| Wireframe final |
|:---:|
| ![Final Wireframe](Images/User_UI_pictures/Wireframe%20Final.png) |

### How the final design was chosen

The reason 'Wireframe final' was the chosen wireframe is because, we felt this was the closest design to something similar to applications that the user would typically use. This final design was a combination of previous rough designs plus other wireframes and team meetings, as we came to an agreement where both rough designs had good elements between them. After making the final design and reviewing it as a team, we collectively agreed that we liked the final design as it was decided it was the best fit for the user experience. 

The more aesthetically pleasing the UI is the easier and more trustworthy the user finds the UI. So, we decided to pair distinct features such as a parchment scroll chat container, with a balanced and clean layout which assists with an immersive experience. 

With the design we took both, the Law of Proximity and the Law of Similarity into consideration when figuring out how to work on the chat options.: 

Law of Proximity (Yablonski, J., n.d. b) - The elements that we placed closely within the design would be perceived by the user as a related functional group. By placing the chat options (new chat, saved chats, etc.) together, users will most likely assume that these buttons will work similarly. 

Law of Similarity (Yablonski, J., n.d. c)– Elements within the design such as the chat options are very similar in design and visual characteristics, such as they will share the same size buttons, text, etc.  

Something else we had to consider was the paradox of the active user (Yablonski, J., n.d. d). Very rarely will the user read something like a manual to understand how something works before using it. So, when we took that into consideration, we designed the chatbot to be something that was easy to pick up and use.  

To help reduce user cognitive load, it was decided to hide the chat history and the settings unless the user interacted with them. What is meant by this, to not overload the user with every single feature appear on the UI, which would use a lot of space, and to not overwhelm them, we hid the settings the user can change with a pop-out box in which to see the user would have to select the settings button. The same is applied with the saved chats. 

We also designed the chatbot to help with immediate familiarity. It is very likely that users will use other websites and would expect ours to work the same way/in a similar way. So, to help with this, we placed interactive elements which would be in recognizable locations, such as the message input bar being below the chat window alongside the send button.

## Conversation Interaction Design

We needed to gauge an idea on how the typical interaction would work, so we decided to make a design for this. This would show, where the pause will be, when will the JSON file checked, how it would check responses. etc.

| ![Conversation Design](Images/User_UI_pictures/Converstation%20interaction%20design.png) |

The chatbot will read and output messages through a JSON structure. Taking advantage of giving certain words values and depending on importance will result in either a higher or lower value. 

The way the chatbot will read messages and give outputs is through a JSON structure. So, when the user inputs a question, it will go through the backend, which will check a JSON file which stores multiple responses that the chatbot could respond with. Then, once it finds a suitable match, the backend will update and send it to the frontend, which will display the response. 

The way that the backend finds a suitable response in the JSON file is by giving certain words value for each response, so, for example, if the user would ask, "when were you born?", when it is checked for the suitable response, it would look at the weight/values of certain words and if they match or are close to it, it will deem it as the suitable response. Each keyword will also have their own values, so some keywords will have higher values than others. 


# User experience 

The user experience will focus on an engaging and educational chatbot with Julius Caesar. The navigation and usability of the chatbot will follow a familiar layout like a WhatsApp chat conversation format or an AI layout, with quick response times. A settings menu will be implemented in a suitable position, which will provide access to features such as changing accessibility features. The chatbot will express if it does not understand a question. The chatbot will allow users to save previous conversations which can be resumed at any time.  

The accessibility and responsiveness of the chatbot will use clear text with suitable color contrast and identifiable buttons/dialogue. The interface should also adapt to different screen sizes. High contrast modes and dark/light theming will be added along with the ability to adjust text sizes.  

The consistency of the chatbot will be ensured throughout how the responses are displayed and the chat layout. There will also be consistent button placement and navigation.  

The design trade-offs have been balancing the visual experience while keeping the chatbot simple and readable. A detailed historical background would make the experience more immersive; however, it may reduce readability, so a simple high contrast theme is preferable. Adding extensive settings and personalization will improve user engagement, however, would make the chatbot harder to navigate, so a simple consistent menu is more efficient.

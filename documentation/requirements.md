# User stories 

| ID | User Story | Priority |
|---|---|---|
| US01 | As a user, I want to enter and send messages to the chatbot so that I can ask Julius Caesar questions. | Must |
| US02 | As a user, I want to send messages using either the send button or Enter key so that communicating is convenient. | Should |
| US03 | As a user, I want empty messages to be prevented from sending so that unnecessary requests are avoided. | Must |
| US04 | As a user, I want to see my messages and Caesar's responses displayed separately and chronologically so that I can follow the conversation. | Must |
| US05 | As a user, I want to see a typing indicator and message timestamps so that I know when Caesar is responding and when messages were sent. | Should |
| US06 | As a user, I want to scroll through previous messages and automatically see the latest messages so that I can follow the conversation easily. | Should |
| US07 | As a new user, I want to see suggested questions when opening the chatbot so that I know what I can ask Caesar. | Should |
| US08 | As a user, I want Julius Caesar to respond to my questions using his historical personality and speaking style so that the conversation feels authentic. | Must |
| US09 | As a user, I want Caesar to provide historically accurate and relevant information about his lifetime so that I can learn about Roman history. | Must |
| US10 | As a user, I want Caesar to provide a fallback response when he cannot answer a question so that I am not left without a response. | Must |
| US11 | As a user, I want Caesar to avoid making up historical information or answering questions outside his knowledge so that I receive reliable information. | Must |
| US12 | As a user, I want Caesar's portrait to change expression depending on the conversation so that his reactions make the chatbot more immersive. | Should |
| US13 | As a user, I want my conversations to be saved locally so that I can access previous discussions. | Should |
| US14 | As a user, I want to select previous conversations or start a new one so that I can manage different discussions. | Should |
| US15 | As a user, I want to download and import conversations as JSON files so that I can keep and restore previous discussions. | Should |
| US16 | As a user, I want to delete individual conversations or clear my saved history so that I can manage my stored conversations. | Should |
| US17 | As a user, I want the chatbot to limit saved conversations to 20 and ignore invalid saved files so that local storage and chat history remain manageable. | Should |
| US18 | As a user, I want to change the chat text size and enable high-contrast mode so that I can improve readability. | Should |
| US19 | As a user, I want to choose between day, dusk and night themes so that I can customise the appearance of the chatbot. | Should |
| US20 | As a user, I want my display preferences to be remembered so that my chosen settings remain consistent when I return. | Should |

# User personas


## Persona 1 – Teacher

**Background:**
A teacher who teaches history and wants to make learning about Ancient Rome more interactive and engaging for students.

**Goals:**
- Make history lessons more interesting.
- Help students understand Julius Caesar and his achievements.
- Encourage students to explore historical topics independently.

**Needs and expectations:**
- Historically accurate responses.
- An interactive chatbot with Caesar's personality.
- Suggested questions to help students get started.
- A simple and easy-to-use interface.

**Potential frustrations:**
- Historically inaccurate information.
- Repetitive or irrelevant responses.
- Complicated interfaces that are difficult to navigate.

## Persona 2 – University Student

**Background:**
A university student studying history who uses online resources to research historical figures and events, particularly the Roman Empire.

**Goals:**
- Improve their understanding of Julius Caesar.
- Research important historical events.
- Use interactive resources to support their studies.

**Needs and expectations:**
- Relevant and historically accurate responses.
- Ability to ask follow-up questions.
- Saved conversations to revisit previous research.
- Ability to download conversations for future reference.

**Potential frustrations:**
- Inaccurate historical information.
- Losing previous conversations.
- Responses that do not answer their questions.

## Persona 3 – History Enthusiast

**Background:**
Someone with a strong personal interest in Ancient Rome who enjoys reading books, watching documentaries and exploring historical events.

**Goals:**
- Explore Julius Caesar's life and achievements.
- Understand historical events from Caesar's perspective.
- Discover interesting details about Ancient Rome.

**Needs and expectations:**
- A consistent historical personality.
- Detailed and relevant responses.
- The ability to continue conversations.
- Historically appropriate answers.

**Potential frustrations:**
- Generic responses that lack historical context.
- Caesar discussing events outside his lifetime as if he knew about them.
- Repetitive answers.

## Persona 4 – Secondary School Student

**Background:**
A school student studying the Roman Empire who prefers interactive learning tools over traditional textbooks.

**Goals:**
- Learn about Julius Caesar in an enjoyable way.
- Understand important events during his lifetime.
- Explore historical topics independently.

**Needs and expectations:**
- Simple and easy-to-understand responses.
- Suggested questions to help them explore topics.
- An engaging chatbot with visual reactions.
- An easy-to-navigate interface.

**Potential frustrations:**
- Complicated historical explanations.
- Difficult navigation.
- Uninteresting or repetitive interactions.

## Persona 5 – Casual Learner

**Background:**
Someone with a general interest in history who enjoys learning about different historical figures during their spare time.

**Goals:**
- Learn more about Julius Caesar.
- Explore history at their own pace.
- Enjoy an interactive educational experience.

**Needs and expectations:**
- Clearly identifiable buttons and controls.
- Adjustable text size.
- High-contrast display options.
- Simple navigation and readable responses.

**Potential frustrations:**
- Small text that is difficult to read.
- Confusing website layouts.
- Difficulty finding previous conversations.

## Persona 6 – General Technology User

**Background:**
Someone who regularly uses websites and applications and enjoys experimenting with new technology. They have a general interest in history but do not study it academically.

**Goals:**
- Experience an interactive historical chatbot.
- Ask questions out of curiosity.
- Explore different topics about Julius Caesar.

**Needs and expectations:**
- Quick responses.
- A visually appealing interface.
- Different appearance themes.
- A responsive and easy-to-use website.

**Potential frustrations:**
- Slow response times.
- Technical errors when sending messages.
- An interface that does not work properly on different screen sizes.

## Persona and Requirements Overview

| Persona | Most Relevant Requirements |
|---|---|
| Teacher | Historical accuracy, suggested questions, chatbot personality |
| University Student | Saved conversations, JSON export, historical accuracy |
| History Enthusiast | Historical responses, conversation continuity, varied responses |
| Secondary School Student | Suggested questions, visual reactions, simple interface |
| Casual Learner | Text size, high contrast, accessible navigation |
| General Technology User | Response speed, themes, responsive design |

# Chatbot Analysis and Requirements

An ID shows the kind of requirement.
FR is a functional requirement: what the system shall do.
NFR is a non-functional requirement: a constraint on how well, how safely, or how consistently it does that.
WO is for requirements that won't exist: they could be implemented in the future however, they won't be considered at this present time in development.

## MoSCoW prioritisation

| Priority | Meaning |
|---|---|
| Must have | Required for the chatbot to meet its purpose. |
| Should have | Important, but the chatbot can still be used without it. |
| Could have | Desirable if time allows. |
| Won't have | Agreed out of scope for this version. See the list below. |

A Must have is worded so that one observation can show whether it passed.

### Won't have

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| W01 | The system shall not provide user accounts or a login. | Keeps the chatbot a single-user page, with no account to create or protect. | Proposed requirement | Won't have |
| W02 | The system shall not share conversations between users. | A saved conversation belongs to the browser it was saved in. | Proposed requirement | Won't have |
| W03 | The system shall not look up facts on the live web. | Answers come from the predefined set, not from a source the figure could not have known. | Proposed requirement | Won't have |

## Functional requirements

### Message input

The composer at the bottom of the chat.

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| FR01 | The system shall provide a text input field at the bottom of the chat interface. | Allow users to enter questions and communicate with the chatbot. | Initial Requirements | Must have |
| FR02 | The system shall allow users to enter text into the chat input field. | Provides users with the ability to ask their own questions. | Initial Requirements | Must have |
| FR03 | The system shall provide a send button to submit messages to the chatbot. | Gives users a clear way to send their questions. | Group meeting/discussion | Must have |
| FR04 | The system shall allow users to submit a message by pressing the enter key. | Makes sending messages quicker and easier. | Group meeting/discussion | Should have |
| FR05 | The system shall prevent empty messages from being submitted. | Prevents unnecessary requests and improves usability. | Initial requirements | Must have |
| FR31 | The system shall not submit another message while a reply is still being prepared. | Stops a second question from overtaking a reply that has not arrived. | Implemented website feature | Must have |

### Conversation display

What the user sees in the chat window, including the portrait beside it.

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| FR06 | The system shall display submitted user messages within the chat window. | Allows users to see the questions they have asked. | Initial Requirement | Must have |
| FR08 | The system shall display the chatbot's responses separately from user messages. | Makes conversations easier to follow and distinguish. | Initial requirements | Must have |
| FR13 | The system shall allow users to continue sending messages after receiving a chatbot response. | Allows users to have ongoing conversations rather than single interactions. | Initial requirements | Must have |
| FR14 | The system shall display a typing indicator while the chatbot is generating a response. | Helps users understand that their message has been received and is being processed. | Initial requirements | Should have |
| FR15 | The system shall display the time at which each user message was sent and each chatbot response was generated, in a consistent and readable format. | Helps users understand the order and timing of messages. | Initial requirements | Should have |
| FR17 | The system shall display previous messages within the current conversation when the user scrolls upwards. | Allows users to review earlier parts of a conversation. | Initial requirements | Should have |
| FR18 | The system shall automatically display the latest messages when a new message is sent. | Allows users to follow the conversation without manually scrolling down. | Initial requirements | Should have |
| FR24 | The system shall provide suggested questions when the chat window is empty, and submit a suggested question when the user selects it. | Helps users understand what they can ask the historical figure. | Initial requirements | Should have |
| FR30 | The system shall show a portrait of Julius Caesar whose expression reflects the conversation: a statue when the chat is empty, thinking while a reply is being prepared, happy after a matched reply, angry after a fallback, and raging after an insult. | Makes the figure's reaction visible without adding another message. | Implemented website feature | Should have |

### Historical responses

How a sent message becomes Caesar's reply.

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| FR07 | The system shall generate a response after receiving a valid user message. | Provides the main purpose of the chatbot. | Group meeting/discussion | Must have |
| FR09 | The system shall generate responses using the same speaking style and personality of the selected historical figure, Julius Caesar. | Creates an immersive experience and makes the chatbot unique. | Initial requirements | Must have |
| FR10 | The system shall provide historically accurate information when answering questions about Julius Caesar and about events within his lifetime. | Ensures the chatbot is useful for educational purposes. | Group meeting/discussion | Must have |
| FR11 | The system shall provide responses that are relevant to the subject of the user's question. | Prevents unrelated answers and improves response accuracy. | Initial requirements | Must have |
| FR12 | The system shall display a fallback response when it cannot identify an appropriate response to a user's question. | Prevents the chatbot from leaving the user without a response. | Initial requirements | Must have |
| FR32 | The system shall tell the user when a reply cannot be obtained, and shall leave the chat usable. | Stops a failed request from looking like Caesar has chosen not to answer. | Proposed requirement | Should have |
| FR33 | The system shall give a fallback response when a question is outside Julius Caesar's lifetime or is not covered by the predefined answers, and shall not answer that question with an invented fact. | Keeps the chatbot inside the period it can speak about. | Project summary | Must have |

### Saved conversations

Local history, and the chat actions beside it.

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| FR19 | The system shall save chat conversations locally so that users can return to previously saved conversations. | Supports chat history and allows users to revisit earlier discussions. | Initial requirements | Should have |
| FR20 | The system shall allow users to access their previously saved chat conversations. | Makes previous discussions available for future reference. | Initial requirements | Should have |
| FR21 | The system shall allow users to select a previous conversation from their chat history. | Makes it easier to return to a particular discussion. | Initial requirements | Should have |
| FR22 | The system shall allow users to start a new conversation from their chat history. | Allows users to begin a separate discussion without continuing the previous one. | Initial requirements | Should have |
| FR23 | The system shall display an empty chat interface when a new conversation is started. | Clearly indicates that the user has started a fresh conversation. | Initial requirements | Should have |
| FR25 | The system shall allow the user to download the open conversation as a JSON file. | Lets the user keep a copy outside the browser. | Implemented website feature | Should have |
| FR26 | The system shall allow the user to import a previously downloaded chat, and shall say when the chosen file is not a saved chat. | Lets the user bring a saved copy back into the conversation. | Implemented website feature | Should have |
| FR27 | The system shall allow the user to delete one saved conversation. | Lets the user remove a discussion they no longer want. | Implemented website feature | Should have |
| FR28 | The system shall allow the user to clear every saved conversation without clearing the conversation still open on screen. | Lets the user empty the history without losing the chat they are reading. | Implemented website feature | Should have |
| FR29 | The system shall store no more than 20 conversations locally, and shall not save a new conversation once that limit is reached until a saved conversation is removed. | Stops the saved list from growing without a stated bound. | Implemented website feature | Should have |
| FR34 | The system shall skip a saved conversation that does not match the expected shape, and shall not display it as a conversation. | Stops a damaged save from appearing as a broken chat. | Implemented website feature | Should have |
| FR35 | The system shall tell the user when a conversation cannot be saved in the browser. | Tells the user that a return visit will not find that conversation. | Proposed requirement | Should have |

## Non-functional requirements

### Performance

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| NFR01 | The chatbot shall display a response to a user's message within 5 seconds under normal operating conditions. | Helps maintain user engagement and provides a smooth experience. | User stories/wants | Must have |
| NFR04 | The system shall use a database of predefined answers to provide prompt responses to commonly asked questions. | Helps improve response speed and consistency. | Initial requirements | Should have |
| NFR05 | The chatbot shall be optimised to minimise unnecessary delays when generating responses. | Ensures a smooth user experience. | Initial requirements and group meeting | Must have |

### Dialogue quality

Constraints on what a reply may claim, and how it is phrased. These are behaviour rules, not layout rules.

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| NFR06 | The chatbot shall be able to interpret questions containing minor spelling mistakes. | Helps prevent repetitive interactions and improves immersion. | Team meeting | Should have |
| NFR07 | The chatbot shall provide varied responses where appropriate to create a more natural conversational experience. | Helps prevent repetitive interactions and improves immersion. | Team meeting | Could have |
| NFR08 | The chatbot shall maintain a consistent speaking style throughout conversations. | Helps preserve the identity and personality of the historical figure. | Initial requirements | Must have |
| NFR09 | The chatbot shall avoid presenting historically inaccurate information as confirmed fact. | Maintains the educational reliability of the system. | Group discussion | Must have |

### Visual design

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| NFR11 | The website shall use a consistent colour scheme across its different interface sections. | Creates a visually consistent and professional interface. | Design requirements | Should have |
| NFR12 | The website shall maintain consistent typography and text formatting throughout the interface. | Improves readability and provides a consistent appearance. | Design requirements | Should have |
| NFR14 | The website shall provide readable text against its background in the day, dusk, and night themes. | Supports readability across different display preferences. | Implemented website features | Should have |
| NFR15 | The website shall maintain a consistent layout when switching between the day, dusk, and night themes. | Prevents the interface from being difficult to navigate when changing themes. | Implemented website feature | Should have |
| NFR21 | The website shall maintain a responsive layout when viewed on different screen sizes. | Allows users to access the chatbot on different devices. | Proposed requirement | Could have |

### Usability and accessibility

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| NFR02 | The system shall make it clear that Julius Caesar is being represented by an artificial chatbot rather than the real historical figure. | Avoids misleading users and establishes transparency. | Group discussion | Must have |
| NFR16 | The chatbot interface shall remain easy to navigate for users with limited technical experience. | Makes the system suitable for a wider range of users. | Initial requirements | Must have |
| NFR17 | The website shall use clearly identifiable buttons and controls. | Helps users understand how to interact with the chatbot. | Initial requirements | Must have |
| NFR19 | The website shall display messages in a clear and chronological order. | Makes conversations easier to follow. | Group discussion | Must have |
| NFR22 | The website shall let the user set the chat text size between 14 and 24 pixels, and shall remember that choice. | Lets users make the conversation readable without changing the layout. | Implemented website feature | Should have |
| NFR23 | The website shall provide a high-contrast display option, and shall remember whether it is on. | Supports users who need a stronger separation between text and background. | Implemented website feature | Should have |
| NFR24 | The website shall provide day, dusk, and night scene themes, and shall remember the selected theme. | Lets the user keep a display preference between visits. | Implemented website feature | Should have |

### Privacy

| ID | Requirement | Justification | Source | MoSCoW priority |
|---|---|---|---|---|
| NFR25 | The system shall send the user's message text only to this system's chat API. | Stops the question from being passed to another service. | Proposed requirement | Must have |
| NFR26 | The system shall keep saved conversations and display settings in the user's browser. | Keeps the history and preferences on the machine the user is using. | Proposed requirement | Must have |

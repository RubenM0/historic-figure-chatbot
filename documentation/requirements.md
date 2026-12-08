# Chatbot Analysis and Requirements

## MoSCoW prioritisation

## Functional requirements

| ID | Requirement | Requirement type | Justification | Source | MoSCoW priority |
|---|---|---|---|---|---|
| FR01 | The system shall provide a text input field at the bottom of the chat interface. | Functional | Allow users to enter questions and communicate with the chatbot. | Initial Requirements | Must have |
| FR02 | The system shall allow users to enter text into the chat input field. | Functional | Provides users with the ability to ask their own questions | Initial Requirements | Must have |
| FR03 | The system shall provide a send button to submit messages to the chatbot. | Functional | Gives users a clear way to send their questions. | Group meeting/discussion | Must have |
| FR04 | The system shall allow users to submit a message by pressing the enter key. | Functional | Makes sending messages quicker and easier. | Group meeting/discussion | Should have |
| FR05 | The system shall prevent empty messages from being submitted. | Functional | Prevents unnecessary requests and improves usability. | Initial requirements | Must have |
| FR06 | The system shall display submitted user messages within the chat window. | Functional | Allows users to see the questions they have asked. | Initial Requirement | Must have |
| FR07 | The system shall generate a response after receiving a valid user message. | Functional | Provides the main purpose of the chatbot. | Group meeting/discussion | Must have |
| FR08 | The system shall display the chatbots responses separately from user messages. | Functional | Makes conversations easier to follow and distinguish. | Initial requirements | Must have |
| FR09 | The system shall generate responses using the same speaking style and personality of the selected historical figure, Julius Ceaser. | Functional | Creates an immersive experience and makes the chatbot unique. | Initial requirements | Must have |
| FR10 | The system shall provide historically accurate information when answering questions about Julius Caesar and his lifetime. | Functional | Ensures the chatbot is useful for educational purposes. | Group meeting/discussion | Must have |
| FR11 | The system shall provide responses that are relevant to the subject of the user’s question. | Functional | Prevents unrelated answers and improves response accuracy. | Initial requirements. | Must have |
| FR12 | The system shall display a fallback response when it cannot identify an appropriate response to a users question. | Functional | Prevents the chatbot from leaving the user without a response. | Initial requirements | Must have |
| FR13 | The system shall allow users to continue sending messages after receiving a chatbot response. | Functional | Allows users to have ongoing conversations rather than single interactions. | Initial requirements | Must have |
| FR14 | The system shall display a typing indicator while the chatbot is generating a response. | Functional | Helps users understand the order and timing of messages. | Initial requirements | Should have |
| FR15 | The system shall display the time at which each user's message was sent. | Functional | Helps users understand the order and timing of messages. | Initial requirements | Should have |
| FR16 | The system shall display the time at which each chatbot response was generated. | Functional | Makes the conversation easier to follow chronologically. | Initial requirements | Should have |
| FR17 | The system shall display previous messages within the current conversations when the user scrolls upwards. | Functional | Allows users to review earlier parts of a conversation. | Initial requirements | Should have |
| FR18 | The system shall automatically display the latest messages when a new message is sent. | Functional | Allow users to follow the conversation without manually scrolling down. | Initial requirements | Should have |
| FR19 | The system shall save chat conversations locally so that users can return to previously saved conversations. | Functional | Supports chat history and allows users to revisit earlier discussions. | Initial requirements | Should have |
| FR20 | The system shall allow users to access their previously saved chat conversations. | Functional | Makes previous discussions available for future reference | Initial requirements | Should have |
| FR21 | The system shall allow users to select a previous conversation from their chat history. | Functional | Makes it easier to return to a particular discussion. | Initial requirements | Should have |
| FR22 | The system shall allow users to start a new conversation from their chat history. | Functional | Allows users to begin a separate discussion without continuing the previous one. | Initial requirements | Should have |
| FR23 | The system shall display an empty chat interface when a new conversation is started. | Functional | Clearly indicates that the user has started a fresh conversation. | Initial requirements | Should have |
| FR24 | The system shall provide suggested questions when the chat window in empty. | Functional | Helps users understand what they can ask the historical figure. | Initial requirements | Should have |

## Non-functional requirements

| ID | Requirement | Requirement type | Justification | Source | MoSCoW priority |
|---|---|---|---|---|---|
| NFR01 | The chatbot shall display a response to a user's message within 5 seconds under normal operating conditions. | Non-functional | Helps maintain user engagement and provides a smooth experience. | User stories/wants | Must have |
| NFR02 | The system shall make it clear that Julius Caesar is being represented by an artificial chatbot rather than the real historical figure. | Non-Functional | Avoids misleading users and establishes transparency. | Group discussion | Must have |
| NFR03 | The chatbot shall provide historically accurate information about events within the historical figure's lifetime. | Non-Functional | Ensures the chatbot is suitable for educational use. | Group discussion | Must have |
| NFR04 | The system shall use a database of predefined answers to provide prompt responses to commonly asked questions. | Non-Functional | Helps improve response speed and consistency. | Initial requirements | Should have |
| NFR05 | The chatbot shall be optimised to minimise unnecessary delays when generating responses. | Non-Functional | Ensures a smooth user experience. | Initial requirements and group meeting | Must have |
| NFR06 | The chatbot shall be able to interpret questions containing minor spelling mistakes. | Non-functional | Helps prevent repetitive interactions and improves immersion. | Team meeting | Should have |
| NFR07 | The chatbot shall provide varied responses where appropriate to create a more natural conversational experience. | Non-Functional | Helps prevent repetitive interactions and improves immersion. | Team meeting | Could have |
| NFR08 | The chatbot shall maintain a consistent speaking style throughout conversations. | Non-Functional | Helps preserve the identity and personality of the historical figure. | Initial requirements | Must have |
| NFR09 | The chatbot shall avoid presenting historically inaccurate information as confirmed by fact. | Non-Functional | Makes the system accessible and suitable for an educational environment. | User stories/wants | Must have |
| NFR10 | The chatbot shall avoid presenting historically inaccurate information as confirmed by fact. | Non-Functional | Maintains the educational reliability of the system. | Group discussion | Must have |
| NFR11 | The website shall use a consistent colour scheme across its different interface sections. | Non-Functional | Creates a visually consistent and professional interface. | Design requirements | Should have |
| NFR12 | The website shall maintain consistent typography and text formatting throughout the interface. | Non-Functional | Improves readability and provides a consistent appearance. | Design requirements | Should have |
| NFR13 | The chat interface shall clearly distinguish between messages sent by the user and responses generated by Caesar. | Non-Functional | Makes conversations easier to read and understand. | Initial requirements | Must have |
| NFR14 | The website shall provide readable text against its background in both light and dark themes. | Non-Functional | Supports readability across different display preferences. | Implemented website features | Should have |
| NFR15 | The website shall maintain a consistent layout when switching between light and dark mode. | Non-Functional | Prevents the interfce from being difficult to navigate when changing themes. | Implemented website feature | Should have |
| NFR16 | The chatbot interface shall remain easy to navigate for users with limited technical experience. | Non-Functional | Makes the system suitable for a wider range of users. | Initial requirements | Must have |
| NFR17 | The website shall use clearly identifiable buttons and controls. | Non-functional | Helps users understand how to interact with the chatbot. | Initial requirements | Must have |
| NFR18 | The website shall provide visual feedback when the chatbot is processing a message. | Non-Functional | Reassures users that their message has been received and is being processed. | Implemented website feature | Should have |
| NFR19 | The website shall display messages in a clear and chronological order. | Non-Functional | Makes conversations easier to follow. | Group discussion | Must have |
| NFR20 | The website shall display message timestamps in a consistent and readable format. | Non-Functional | Helps users understand when messages were sent and received. | Implemented website feature | Should have |
| NFR21 | The website shall maintain a responsive layout when viewed on different screen sizes. | Non-Functional | Allows users to access the chatbot on different devices. | Proposed requirement | Could have |

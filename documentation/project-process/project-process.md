# Project Process Documentation

A group chat was created for team members to discuss ideas, how we would implement features, what we needed to work on, checking who is available, and how we would plan meetings. Meetings would take place either in person or on calls, usually after labs to further discuss workload distribution and any questions regarding the assignment. 

The GitHub repository was created by Ruben Mazziotta (s5706207) with the other team members being added as contributors. The project originally stayed private until the required progress report (23rd of November 2026) when it was switched to public. There are 4 branches: “development” was used for testing and pushing any changes with git message conventions used for messages, “release” was used for testing builds at certain stages, “polish” was used for making the page more interactive and cleaner for users and “master” was for the final build. 

All collaborators can contribute to the repository and when changes are made, they are pushed to “development” and discussed in the aforementioned group chat. This then allows other members to check code quality, find any potential bugs, and merge their local changes. Merges would be discussed beforehand and made sure everyone approved. Progress tracking can be seen through commit histories and group chat messages. 

A concern was having multiple group members working and pushing multiple features to the single development branch so making separate branches that would merge into development was considered however a majority of the codebase was written by one person before others worked on it and each group member had different times they would work and push features which was talked about in messages so conflicts were not a problem and did not happen. The polish branch was made late into development as it was not required until we had all core features developed so consideration about having multiple branches on the development branch was implemented for this specific case. 

Meetings also took place in person. A beta testing branch called “release” was used to test features before merging big changes to “master”. The master branch was used only for major changes that were considered stable builds and were tested on the release branch. 

Markdowns for AI agents were created to let the agents know what they are working with, how the codebase works, and what should/should not be implemented. An AGENTS.md was created that references custom skills and subagents however it is also written that if agents cannot find those files, to continue as the markdown is expected to be shared with members that do not have all the extra parts. 

We started by writing the project summary to understand what features we would want in the final product. This ended up changing such as going from having just an image of Julius Caesar to him starting as a statue until a message got sent then he cycles images depending on his actions e.g. thinking when replying, being happy once giving an answer. Other choices that got replaced was having Caesar message first however this would conflict with the statue idea and so two random starter questions were given that the user could choose to click and send, making it easier to start a conversation with Caesar and have a specific topic to talk about. 

Technical design issues include constant amendments to requirements and visual designs. For example, creating an extension of chat saving and importing which allows a user to click and view up to 20 past conversations without needing to save and import them. This was a feature added later into development which proved to be useful from a testing point and user experience point. Designs and implementation of core features were tackled early and sorted with each group member being tasked to complete and having to send a message before and after pushing a change. Frequent checks of the repository were also advised to make sure each person had the most up to date version. Some smaller and easy to miss bugs caused problems, such as the earlier mentioned window shrinking issue in which UI elements would overlap. This was fixed; however, some overlapping issues still occurred, but we decided to leave it as it was not a concern for the final build and an easily fixable problem that would happen in rare scenarios. This could be a problem for mobile devices however our target audience was not specifically for them. Rewrites within the project summary, as previously stated, occurred with decisions on how Caesar would be presented. 

We then also decided to change the chatbot messaging window to be a scroll as it would look like the user and the chatbot are sending scrolls to each other rather than generic messages. This choice made the experience more unique and engaging. 

Testing was done occasionally by the group members as they were working on their assigned features. They would report back on found issues and either fix them themselves or ask another group member to help. When a stable version of the chatbot was created, one of the group members tested the bot extensively to see what we could improve and do differently before considering the chatbot finished. We found that most problems came from how the chatbot would respond, which required a lot of technical tweaking and adjustments, especially once more responses and unique responses were created. 

Things that went well include setting up meeting times, having open discussions agreeing or disagreeing on ideas, planning and preparations, set up of project e.g. having a repository set up early. Some issues were late/poor online communication and poor task checking until later into the project in which this was communicated about and was mostly sorted. 

The final project turned out to be better than expected and allows for basic conversations with the chosen historical figure. A lot of tweaking and testing was carried out on making sure Ceasar responded well, especially when it came to adding many more responses. Lessons learnt came from understanding that building an application requires clear communication of goals, proper prioritising of feature implementation, managing functionality expectations, and knowing the target audience. When building software, methods can change and may be better than others however being able to take an approach, following it through and justifying the methods taken is important and helps with building future software as you then become aware of the new possibilities. 

This project could have been improved by giving the option to switch to different Roman leaders, e.g. Augustus, who would read a separate JSON file and answer differently, and allowing for more dynamic features such as background sky changes based on the real-world time of day. More planning could have also been done by considering a better git workflow and using more branches rather than relying on group members to message when they would start working on and push features. Having planned the documentation stages would have helped with understanding what we needed to work on and how we would implement features, taking advantage of timed group documentation recaps and amendments rather than whenever we wanted to. While git commit messages show the changes we made, detailed explanations were left out. 


Figure 14 – Screenshot of weekly group chat checkup message (does not show entire message)

| Figure 14 |
|:---:|
| ![Figure 14 – Screenshot of weekly group chat checkup message](figure14.png) |

Figure 15 & 16 – Screenshots showing tasks list the team must work on

| Figure 15 | Figure 16 |
|:---:|:---:|
| ![Figure 15 – Tasks list the team must work on](figure15.png) | ![Figure 16 – Tasks list the team must work on](figure16.png) | 

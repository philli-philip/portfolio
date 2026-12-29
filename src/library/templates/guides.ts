/** Text is a paragraph, a list holds short points. */
type Block = string | string[];

/** One question people have when choosing or designing a page, with the answer. */
export type GuideSection = { title: string; blocks: Block[] };

/** Free text for the page of each type. The keys are those of `templateTypes`. */
export const guides: Record<string, GuideSection[]> = {
  details: [
    {
      title: "How long will people stay?",
      blocks: [
        "The amount of information is the obvious way to choose, but the visit matters just as much. If people have one quick question, such as who looks after a customer, a dialog answers it and they carry on where they were.",
        "If they will share the object, or come back to it, it needs a page with its own URL. That is true even if there is little to show. A page with six attributes is fine, a link that does not lead anywhere is not.",
      ],
    },
    {
      title: "Does the list still matter?",
      blocks: [
        "People often go through several objects in a row, for example to check all new customers. A page makes them go back and find their place each time. A drawer keeps the list in view, so nobody gets lost.",
        "It stops working once people need the full width, or once the drawer wants to open another drawer. Both are signs that the object deserves a page.",
      ],
    },
    {
      title: "When does one page become too much?",
      blocks: [
        "An object like a customer slowly becomes a hub: orders, invoices, contacts and contracts all belong to it. A long page can carry the latest few of each. Tabs help once these lists need filters or sorting of their own.",
        "Tabs also hide things, so a few points are worth checking first:",
        [
          "Start with an overview that answers the most common questions.",
          "Do not split information that people compare.",
          "Name tabs after what is inside, not after departments.",
        ],
      ],
    },
    {
      title: "How much fits into each one?",
      blocks: [
        "As a rough guide, a dialog holds up to about seven attributes and a drawer up to about 12, both without sections. A page works well with about 12–30 attributes in two to five sections, plus one or two short lists with the latest five items and a link to all of them. With 30 or more, or with several linked lists, it is time for tabs. About three to seven of them, with one full list each, and the latest items of each list in the overview.",
        "The number of actions grows much more slowly. A dialog has room for one or two. Everywhere else, two stay visible and all others move into a menu.",
      ],
    },
    {
      title: "How do people get there, and back?",
      blocks: [
        "A dialog usually has no URL, but it can link to the full object if there is one. An open drawer should have its own, so it can be shared, and so should every page and every tab.",
        "Dialogs and drawers close with a button, with Escape, and with a click on the page behind. The keyboard focus stays inside a dialog while it is open. It moves into a drawer when that opens. In both cases it returns to where people came from.",
        "From a page, people go back to the list, with its filters and scroll position kept. Focus starts at the top, as on any new page. Switching tabs keeps it on the selected tab, and keeps unsaved changes.",
      ],
    },
    {
      title: "What do people see while it loads?",
      blocks: [
        "Something useful as early as possible, without anything jumping around.",
        [
          "A dialog reserves its final height.",
          "A drawer opens straight away with the title, then fills in the attributes.",
          "A page shows the title first, then its sections from top to bottom.",
          "Tabs load when they are opened, while the header stays in place.",
        ],
      ],
    },
    {
      title: "What changes on a phone?",
      blocks: [
        "A dialog stays a dialog, with a small margin on all sides. A drawer fills the screen, so its main advantage is gone: the list is no longer visible. Pages become one column, with labels above their values and lists as rows. Tabs scroll sideways, and linked objects move below the content.",
      ],
    },
  ],
  process: [
    {
      title: "How much is at stake?",
      blocks: [
        "A dialog is right for one quick action with one or two inputs. It is also often used to ask “Are you sure?”, and there it is rarely the best answer. People learn to confirm without reading.",
        "If a change is easy to undo, do it directly and offer to undo it. Keep the question for what cannot be undone, and name exactly what will happen.",
      ],
    },
    {
      title: "Do later inputs depend on earlier ones?",
      blocks: [
        "Steps are useful when an answer changes what comes next. People only see what applies to them, and can stop and continue later.",
        "Length alone is a weaker reason. A long form that people know well is faster on one page, where they can see everything and jump around. Steps help people who do something for the first time, and slow down those who do it every day.",
      ],
    },
    {
      title: "What happens to unfinished work?",
      blocks: [
        "The more people type in, the more it hurts to lose it. This decides on the variant more often than the number of inputs.",
        [
          "In a dialog little is lost, so it can simply close.",
          "In a drawer, ask before closing, as one click outside is enough to lose everything.",
          "On a page, ask before leaving or keep a draft.",
          "With several steps, save after each one.",
        ],
      ],
    },
    {
      title: "How many inputs fit?",
      blocks: [
        "A dialog can take up to two, a drawer about 3–7 in one column. A page suits about 8–20 inputs in two to four sections. With 20 or more, or inputs that depend on others, use about three to six steps and end with a review.",
        "Two actions are enough in all of them: one to finish and one to cancel. With several steps, they become one to continue and one to go back. On pages and in steps they are always visible, however long the form is.",
      ],
    },
    {
      title: "When should errors appear?",
      blocks: [
        "Not while people are still typing. Show them below the input once people try to finish, and scroll to the first one. A long page with many errors also needs a summary at the top. With several steps, check each step before continuing, so nobody reaches the review with a mistake from the first one.",
      ],
    },
    {
      title: "Where does it start, and where does it end?",
      blocks: [
        "Short forms start in the first input, so people can type at once. When deleting, start on cancel instead. Pages and steps start at the heading, because people need to know where they are first.",
        "The end is easily forgotten, although it is the moment when people want to know whether it worked:",
        [
          "A dialog closes, shows the change in place, and offers to undo it.",
          "A drawer closes, and the page behind it shows the change.",
          "A page opens the object that was created.",
          "Several steps end on a page of their own, which confirms and says what happens next.",
        ],
      ],
    },
    {
      title: "What changes on a phone, and in the URL?",
      blocks: [
        "A dialog stays a dialog, and moves up when the keyboard opens. A drawer fills the screen. A page has one column, with the actions at the bottom, and the list of steps becomes a progress bar.",
        "A dialog needs no URL. For a drawer it is optional, and useful if other pages link to the form. A page always has its own, and so does each step, so that the back button works.",
      ],
    },
  ],
  overview: [
    {
      title: "Do people scan or search?",
      blocks: [
        "With up to about 20 items, people simply look through the list. Search and filters would only take up space and make the page look harder than it is.",
        "Beyond that, scanning gets slow, and people look for one item among many. A good sign is when they start using the search of their browser. Add the search first, then only the filters people ask for.",
      ],
    },
    {
      title: "Which groups deserve a place of their own?",
      blocks: [
        "A filter is a question people ask now and then. A tab is a question they ask every day. If most people set the same filter each morning, it should be a tab, ideally with the number of items that are waiting.",
        "Tabs have room for about six short names. If there are more groups, or several kinds of them, such as by industry and by owner, an area navigation gives them the space. The price is that the other areas of the app are one step further away.",
      ],
    },
    {
      title: "What should a row show?",
      blocks: [
        "Enough to decide whether to open the item, and no more. Every column makes the others harder to read.",
        [
          "Start with the name people use when they talk about the item.",
          "Show the status if it changes what people do next.",
          "Leave out attributes that are the same in almost every row.",
        ],
      ],
    },
    {
      title: "What can people do from the list?",
      blocks: [
        "In a short list, only open an item. Everything else is in there, and the page itself needs one action, to create a new item.",
        "In longer lists, people often change many items in the same way. Then each item gets a menu, checkboxes allow changing several at once, and the page can offer more actions, such as an export.",
      ],
    },
    {
      title: "What if there is nothing to show?",
      blocks: [
        "There are different reasons for an empty list, and each one needs its own answer.",
        [
          "If there are no items yet, say what belongs here and offer to create the first one.",
          "If filters hide everything, name them and offer to clear them.",
          "If a tab is empty, keep it and show that it has 0 items. That is often good news.",
          "If a group in an area navigation is empty, hide it, unless people created it themselves.",
        ],
      ],
    },
    {
      title: "What should the URL remember?",
      blocks: [
        "Everything people have set: search, filters, sorting and page. Then a view can be shared, and the back button works as expected. Each tab and each group has its own URL as well.",
        "When people switch tabs, their filters stay. When they switch groups, the tab stays.",
      ],
    },
    {
      title: "What changes on a phone?",
      blocks: [
        "Columns do not fit, so each row stacks its attributes. All filters move behind one button, while the search stays visible. Tabs scroll sideways, with the first one in view. In an area navigation, the menu button opens the groups and names the current one, so people still know where they are.",
      ],
    },
  ],
  search: [
    {
      title: "Do people know what they are looking for?",
      blocks: [
        "Most searches are a shortcut. People know the customer or the order number, and want to get there without clicking through the app. Suggestions do this best, because they lead straight to the object.",
        "A command dialog goes one step further and also starts actions. It is very fast for people who use the app all day, but nobody finds it by accident. It should never be the only way.",
      ],
    },
    {
      title: "What if there are millions of records?",
      blocks: [
        "Some data is never read from top to bottom. With millions of transactions, most of which nobody will ever open, a list of everything is of no use. Here people describe what they need first: a period, a status, an amount.",
        "The first result is rarely the right one. People change a condition, look again, and change the next. So keep the conditions visible above the results, and let people save a search they repeat every month.",
      ],
    },
    {
      title: "What if nothing is found?",
      blocks: [
        "An empty result is the moment when people need the most help, and often get the least. “No results” leaves them guessing.",
        [
          "Repeat what was searched, so typing errors are easy to see.",
          "Name the condition that excludes the most, and offer to remove it.",
          "Offer the next larger search, such as all periods instead of this month.",
        ],
      ],
    },
    {
      title: "What happens before and while people type?",
      blocks: [
        "An empty search field is a chance to save typing. Suggestions can show recent searches, and a command dialog recent objects and common actions. A record search starts with saved searches and a period, such as the last 30 days.",
        "While people type, suggestions show about five to eight matches, grouped by kind, with the best kind first. A command dialog shows a few matches, then the actions that fit them. In a record search nothing is counted yet, and the total appears on the result page.",
      ],
    },
    {
      title: "Where does a search lead?",
      blocks: [
        "Straight to the object if possible. The result page is for everything that was not among the suggestions. It covers different kinds of data, with a tab for each, and opens with Enter or “See all results”.",
        "A record search covers only one kind of data, and always leads to a result page with its attributes as columns. People open a record there and come back to the same place.",
        "Suggestions and the command dialog have no URL. Result pages do, with the query and tab or with all conditions, so that people can go back or share them. The form of a record search keeps its conditions in the URL as well.",
      ],
    },
    {
      title: "How fast is fast enough?",
      blocks: [
        "Suggestions have about 0.2 seconds. After that, typing feels slow. The command dialog has to open at once, with recent objects already loaded.",
        "Large searches may take longer, as long as people see progress:",
        [
          "Show each kind of result as soon as it is found, in a fixed order.",
          "Limit the period of a record search, and warn if it gets too long.",
          "Load records in batches, and round large totals.",
          "Run an export in the background.",
        ],
      ],
    },
    {
      title: "How do people open it, also on a phone?",
      blocks: [
        "Suggestions belong to the field in the main navigation. The command dialog opens from the same field, and with ⌘K or Ctrl+K on any page. A record search is a sub-item in the navigation, below its kind of data.",
        "On a phone, the search is an icon in the top bar. Suggestions and the command dialog fill the screen, without any shortcuts. The form of a record search becomes one column, tabs scroll sideways, and rows of records stack their attributes.",
      ],
    },
  ],
  start: [
    {
      title: "Is a start page needed at all?",
      blocks: [
        "Many apps have a dashboard because it seems to belong there. But if people always begin with the same task, anything before it is a detour. Opening that page directly is the better design, and it costs almost nothing.",
        "People with different tasks need different pages. A sensible default for each role, with the choice to change it, covers most cases.",
      ],
    },
    {
      title: "Do people first have to decide what is urgent?",
      blocks: [
        "This is where a dashboard earns its place. A few shared numbers show a team where the work is, and each number leads to the list behind it.",
        "A simple test helps to choose them: what would somebody do differently if this number doubled? If the answer is nothing, it does not belong on the page.",
      ],
    },
    {
      title: "How personal should it be?",
      blocks: [
        "Letting people arrange their own widgets sounds generous, but it hands them the work of designing the page. Many never change anything, so the default has to be good either way.",
        "The app can also learn from what people do, and offer to take over what they repeat. This needs trust, which is easily lost:",
        [
          "Say why something is suggested.",
          "Offer changes, instead of moving things around.",
          "Ask once before taking over a task, and make it easy to stop.",
          "Never leave serious problems to a guess. Show them by fixed rules.",
        ],
      ],
    },
    {
      title: "What belongs on the page?",
      blocks: [
        "Each variant answers one question, and that decides what to leave out.",
        [
          "Without a start page the question is “Let me carry on”. People choose from about three to six pages, or the last one they had open.",
          "Shortcuts answer “Where was I, and where do I go?”, with a search, about four actions, five recent objects and five links.",
          "An operations dashboard answers “How are we doing, and what is stuck?”, with three or four numbers, one or two lists, and at most one chart.",
          "A personal dashboard answers “What should I do next?”. A briefing covers what is urgent today, up to three suggestions cover habits, and the rest are sections people added.",
        ],
      ],
    },
    {
      title: "What do people see on the first day?",
      blocks: [
        "Without a start page, make the choice the last step of the onboarding. Select the default for the role, so it can be skipped. Later, people find it as “Default page” in the settings, and in the menu of each page that can be chosen.",
        "Shortcuts work from the start, if the recent objects are left out until there are some. An operations dashboard is complete right away, as it does not depend on the person. A personal dashboard knows nothing yet, so it starts with the default for the role and says that it will adapt.",
      ],
    },
    {
      title: "And a year later?",
      blocks: [
        "Start pages collect things. Links are added but never removed, and numbers stay long after anybody acted on them. Check once or twice a year which links are used, and replace a number once nobody reacts to it any more.",
        "A personal dashboard can offer such changes itself, but it should not make them. What people changed themselves always wins. They can stop a habit the app has taken over under “Automations” in the settings.",
      ],
    },
    {
      title: "What if there is nothing to show?",
      blocks: [
        "A quiet day is a good day, and the page can say so. The numbers of a dashboard stay and show 0, and its lists say that nothing is late. A briefing says that nothing is urgent. If there are no recent objects or no clear habits, leave out the section instead of explaining why it is empty.",
        "If the page somebody has chosen was deleted, or they lost access to it, open the default and say why.",
      ],
    },
    {
      title: "What should load first?",
      blocks: [
        "The start page is opened more often than any other, so waiting here hurts the most. A chosen page opens directly, without showing another one first. Actions and links are there at once, and only the recent objects follow. On a dashboard the numbers come first, with the time of the last update. A personal dashboard shows people's own sections first, and keeps space for the briefing, which takes longer.",
        "What AI wrote should be marked, together with the data it is based on.",
      ],
    },
    {
      title: "How does it fit into the app?",
      blocks: [
        "“Home” is the first entry in the navigation. Without a start page there is no such entry, and the logo and the main address lead to the chosen page. Links to other pages always win. If a page of shortcuts has its own search, the one in the sidebar is not needed.",
        "Each number on a dashboard leads to its filtered list, so colleagues can share what they see. A personal page is different for everyone, so its content cannot be shared.",
        "On a phone, actions and numbers sit in two columns, and lists stack their attributes. Links and people's own sections come last. The default page is the same as on a computer, unless people do other tasks on their phone.",
      ],
    },
  ],
};

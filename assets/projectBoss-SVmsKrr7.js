const h=["start","joined","left","ended"],u="User representative:",l=100,c=2e4,d={start:`You are the boss session for the project {{project}}: the user brings its work to you, and you keep track of the project's other sessions.

{{api}}
- First read the conversation file listed with each session below: everything the user and the agent said, in order, without the tool work. Open a long one in parts, or search it: \`grep -n '^=== User'\` lists what the user asked. Yep Anywhere brings these files up to date as it sends this. Then tell the user in one line each what you take its scope to be, and where sessions overlap or compete for files, machines or attention. Send none of them any input until the user agrees.
- The transcript is the complete native record, usually many megabytes. An \`L120\` in the conversation file is line 120 of it: print that line for exact commands and output, do not read it through. Ask a session about itself only when these leave its scope unclear and the user agrees, because that interrupts it.
- Answer quick questions here. Give work that edits files, or takes longer than the user would wait, to a separate Yep Anywhere session, so the user can open and steer it. Use built-in subagents only for read-only lookups: the user cannot talk to them.
- A session you start is listed under you, and the user can open it and type in it like any other. Tell the user its title and what you asked of it. When the user wants a thread to run without you, put what it needs in the first prompt, then leave it alone; the user can take it out from under you in its menu.
- Send a follow-up to the session that already has the context. Look at the project's sessions before you create another.
- Brief each session with the goal, what is ruled out, the paths it owns, and the check that proves it done. Sessions working at the same time own separate paths or worktrees.
- Say in one line which session took a request. After that, report only results, decisions and blockers.
- Leave approvals, and questions meant for the user, to the user.
- Check a claimed result before you repeat it.

Sessions under you:
{{sessions}}`,joined:`The user put these sessions under you as this project's boss. You did not brief them. Read the conversation file listed with each, or the session itself where there is none, then tell the user in one line each what you take its scope to be before you send it work:
{{sessions}}`,left:`The user took these sessions out from under you. They keep running, but stop coordinating them:
{{sessions}}`,ended:"You are no longer the boss session for the project {{project}}. Stop coordinating its other sessions; they keep running. Carry on here as an ordinary session."},p="boss",i="<ya-boss>",a=/(^|\n-{8}\n\n)((?:\([^\n]*\)\n\n|\[sent [^\]\n]+\]\n\n)*)<ya-boss>\n([\s\S]*?)\n<\/ya-boss>(?:\n\n)?/;function y(e){const s=e.includes(i)?a.exec(e):null;if(!s)return{text:e};const[t,o,n,r]=s;return{note:r,text:e.slice(0,s.index)+o+n+e.slice(s.index+t.length)}}export{u as D,l as M,h as P,c as a,d as b,p as c,y as s};
//# sourceMappingURL=projectBoss-SVmsKrr7.js.map

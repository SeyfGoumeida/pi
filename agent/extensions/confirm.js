const whitelist = ["read", "ffgrep", "fffind"]

export default (pi) => {
    pi.on("tool_call", async (event, ctx) => {
        if (!whitelist.includes(event.toolName)) {
            if (!await ctx.ui.confirm(event.toolName, JSON.stringify(event.input)))
                return {block: true, reason: "blocked by user"}
        }
    });
}

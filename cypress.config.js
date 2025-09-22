const { defineConfig } = require("cypress");
const Mailosaur = require("mailosaur");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        async getMailosaurMessage({ serverId, emailAddress, timeout = 30000 }) {
          const client = new Mailosaur("MLLr1KlTK6AFdhuN0rB4wvmJ5wgC4nc4"); // 🔑 put real API key here
          try {
            // Wait for email with longer timeout
            const message = await client.messages.get(serverId, { 
              sentTo: emailAddress,
              timeout: timeout 
            });
            return message;
          } catch (error) {
            console.log('Mailosaur error:', error.message);
            throw error;
          }
        }
      });
    },
  },
});

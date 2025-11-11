$(document).ready(function() {
  const chatBody = $('#chat-body');
  const messageInput = $('#message-input');
  const status = $('#status');

  // Load saved messages and draft
  let messages = JSON.parse(localStorage.getItem('messages')) || [];
  messages.forEach(m => appendMessage(m.text, m.time));
  const draft = localStorage.getItem('draft');
  if (draft) messageInput.val(draft);

  // Send message on button click
  $('#send-btn').on('click', sendMessage);

  // Send message on Enter key
  messageInput.on('keypress', function(e) {
    if (e.which === 13 && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Save draft in localStorage
  messageInput.on('input', function() {
    localStorage.setItem('draft', messageInput.val());
    showTypingStatus();
  });

  // Typing indicator
  let typingTimer;
  function showTypingStatus() {
    status.text('Typing...');
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => status.text('Online'), 1000);
  }

  // Append a message
  function appendMessage(text, time) {
    const messageHTML = `
      <div class="message outgoing">
        <div class="text">${text}</div>
        <div class="timestamp">${time}</div>
      </div>
    `;
    chatBody.append(messageHTML);
    chatBody.scrollTo('100%', 500);
  }

  // Send message function
  function sendMessage() {
    const text = messageInput.val().trim();
    if (!text) return;

    const time = moment().format('h:mm A');
    appendMessage(text, time);

    messages.push({ text, time });
    localStorage.setItem('messages', JSON.stringify(messages));
    messageInput.val('');
    localStorage.removeItem('draft');
  }

  // Search functionality
  $('#search-bar').on('input', function() {
    const keyword = $(this).val().toLowerCase();
    $('.message').each(function() {
      $(this).toggle($(this).text().toLowerCase().includes(keyword));
    });
  });

  // === Emoji Picker Setup ===
  const picker = new EmojiButton({
    position: 'top-start',
    autoHide: false,
    showPreview: false
  });

  // Make sure picker toggles when button is clicked
  $('#emoji-btn').on('click', function (e) {
    e.preventDefault();
    picker.togglePicker(this);
  });

  // When an emoji is selected, insert it into textarea
  picker.on('emoji', function (emoji) {
    const currentText = messageInput.val();
    messageInput.val(currentText + emoji);
    messageInput.trigger('input'); // update draft
  });

  
});

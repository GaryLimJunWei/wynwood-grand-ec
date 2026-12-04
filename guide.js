const layouts = {
  3: ['The three-bedroom home', 'Bring the measurements of your beds and dining table. Check how much walking space remains when the bedroom doors and wardrobes are open.'],
  4: ['The four-bedroom home', 'Picture a work call while the family is having dinner. Look at where the fourth room sits, which bathroom guests would use and how sound travels from the living room.'],
  5: ['The five-bedroom home', 'For a multigenerational household, trace the route from the entrance to a bedroom and bathroom. Check door clearances, shower access and space around the dining table.']
};
const buttons = document.querySelectorAll('[data-room]');
for (const button of buttons) {
  button.addEventListener('click', () => {
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    const message = 'Hi Gary, could you share the ' + button.dataset.room + '-bedroom layouts for Wynwood Grand EC?';
    document.getElementById('layoutLink').href = 'https://wa.me/6589527700?text=' + encodeURIComponent(message);
    const [title, description] = layouts[button.dataset.room];
    document.getElementById('roomTitle').textContent = title;
    document.getElementById('roomText').textContent = description;
  });
}

const enquiryDialog = document.querySelector('#interestDialog');
const preferredTopic = document.querySelector('#interestTopic');
const preferredRoom = document.querySelector('#interestRoom');
const enquiryLink = document.querySelector('#interestSend');

function updateEnquiry() {
  const topic = preferredTopic.value.toLowerCase();
  const home = preferredRoom.value ? ' I’m looking at ' + preferredRoom.value + '-bedroom homes.' : '';
  const message = 'Hi Gary, I’m interested in Wynwood Grand EC. Could you help me with ' +
    (topic === 'showflat appointment' ? 'a showflat appointment' : 'the ' + topic) + '?' + home;
  enquiryLink.href = 'https://wa.me/6589527700?text=' + encodeURIComponent(message);
}

preferredTopic.addEventListener('change', updateEnquiry);
preferredRoom.addEventListener('change', updateEnquiry);
document.querySelector('#openInterest').addEventListener('click', () => {
  updateEnquiry();
  enquiryDialog.showModal();
});
enquiryDialog.addEventListener('click', event => {
  if (event.target === enquiryDialog) enquiryDialog.close();
});

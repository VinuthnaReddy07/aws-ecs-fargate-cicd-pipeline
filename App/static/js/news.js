const newsSlot = document.getElementById('news-slot');

const oReqNews = new XMLHttpRequest();
oReqNews.timeout = 35000; // 35 second timeout (slightly longer than backend)
oReqNews.addEventListener('progress', updateProgressCourses);
oReqNews.addEventListener('load', transferCompleteCourses);
oReqNews.addEventListener('error', transferFailedCourses);
oReqNews.addEventListener('abort', transferCanceledCourses);
oReqNews.addEventListener('timeout', transferTimedOut);
oReqNews.open('GET', '/api/news');
oReqNews.send();

function showNews(data) {
  newsSlot.innerHTML = '';
  data.forEach((obj, idx) => {
    const div = document.createElement('div');
    
    // a - title
    const a = document.createElement('a');
    a.setAttribute('href', 'https://aws.amazon.com/' + obj.headlineUrl);
    a.innerText = obj.headline;
    div.appendChild(a);

    // div - post date (2022-09-09T12:00:00Z)
    const divPostDate = document.createElement('div');
    const postDateArr = obj.postDateTime.split('T')[0].split('-');
    const day = postDateArr[2];
    const month = postDateArr[1];
    const year = postDateArr[0];
    divPostDate.innerText = 'Published: ' + month + '/' + day + '/' + year;
    div.appendChild(divPostDate);

    // p - summary
    const p = document.createElement('p');
    p.innerHTML = obj.postSummary;
    div.appendChild(p);

    newsSlot.appendChild(div);
  });
}

function transferCompleteCourses() {
  if (this.status === 200) {
    try {
      showNews(JSON.parse(this.responseText));
    } catch (e) {
      console.error('Failed to parse response:', e);
      showError('Failed to parse news data');
    }
  } else {
    console.error('Request failed with status:', this.status);
    try {
      const errorData = JSON.parse(this.responseText);
      showError(errorData.message || 'Failed to load news');
    } catch (e) {
      showError('Failed to load news');
    }
  }
}

function updateProgressCourses(oEvent) {
  if (oEvent.lengthComputable) {
    let percentComplete = oEvent.loaded / oEvent.total * 100;
    console.log('percentComplete', percentComplete);
  } else {
    console.log('Unable to compute progress information since the total size is unknown.');
  }
}

function transferFailedCourses(evt) {
  console.log('An error occurred while transferring the file.');
  showError('Network error occurred while loading news');
}

function transferCanceledCourses(evt) {
  console.log("The transfer has been canceled by the user.");
  showError('Request was canceled');
}

function transferTimedOut(evt) {
  console.log('The request timed out.');
  showError('Request timed out - please try again later');
}

function showError(message) {
  newsSlot.innerHTML = `<div style="color: red; padding: 20px; background: #fee; border: 1px solid #fcc; border-radius: 4px;">
    <strong>Error:</strong> ${message}
  </div>`;
}

function clickButton() {
  alert('Clicked!!!!!!');
}

const element = <button onClick={clickButton}>Click the button!</button>;
ReactDOM.render(element, document.getElementById('root'));

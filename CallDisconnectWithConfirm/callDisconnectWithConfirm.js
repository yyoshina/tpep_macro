import xapi from 'xapi';

function panelEvent(event) {
  if (event.PanelId === 'btn_call_disc') {
    xapi.Command.UserInterface.Extensions.Panel.Open(
    { PanelId: 'panel_confirm_call_disc', Target: 'Controller' });
  }
}

xapi.Event.UserInterface.Extensions.Panel.Clicked.on(panelEvent);

function pressedEvent(event) {
  if (event.Signal === 'btn_yes_call_disc') {
    xapi.Command.Call.Disconnect();
    xapi.Command.UserInterface.Extensions.Panel.Close( {Target: 'Controller' });
  } else if (event.Signal === 'btn_no_call_disc') {
    xapi.Command.UserInterface.Extensions.Panel.Close( {Target: 'Controller' });
  }
}

xapi.Event.UserInterface.Extensions.Event.Pressed.on(pressedEvent);

function listenToCalls() {
  xapi.Command.UserInterface.Extensions.Panel.Close( {Target: 'Controller' });
}

listenToCalls();
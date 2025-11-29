let lastState = null;

exports.saveState = (state) => {
  lastState = state;
};

exports.getState = () => lastState;

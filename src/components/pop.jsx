const Pop = ({ message }) => {
  if (!message) return null;

  return <div className="pop-message">{message}</div>;
};

export default Pop;

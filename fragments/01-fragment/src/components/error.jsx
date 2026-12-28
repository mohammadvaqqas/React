const Error = ({ food }) => {
  return <>{food.length === 0 ? <h3>There is no food.</h3> : null}</>;
};

export default Error;

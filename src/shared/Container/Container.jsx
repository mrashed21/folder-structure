const Container = ({ children, className = "" }) => {
  return (
    <section className={`max-w-[1800px] w-[90%] mx-auto ${className}`}>
      {children}
    </section>
  );
};

export default Container;

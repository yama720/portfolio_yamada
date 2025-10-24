export default function Section({ children }) {
  return (
    <section
      style={{
        width: 1000,
        height: 600,
        // padding: 16,
        // backgroundColor: '#9f8fac',
        color: '#333',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: '50px',
      }}
    >
      <h2>空</h2>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          width: '100%',
        }}
      >
        {children}
      </div>
    </section>
  );
}

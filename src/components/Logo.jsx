import Logo from './../assets/react.svg';

export default function LogoImg() {
  return (
    <h1
      style={{
        display: 'flex',
        paddingInlineStart: 10,
      }}
    >
      <img src={Logo} alt="ロゴ"></img>
    </h1>
  );
}
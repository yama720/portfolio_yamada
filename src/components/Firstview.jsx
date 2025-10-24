import FirstImage from './../assets/firstview.jpg';

export default function Firstview() {
  return (
    <h1>
      <img
        src={FirstImage}
        alt="トップ画像"
        style={{
          width: 1000,
          height: 500,
        }}
      ></img>
    </h1>
  );
}

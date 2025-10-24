// export default function ListItem(props) {
//   return (
//     <>
//       <li>{props.listName}</li>
//     </>
//   );
// }

// 下記分割代入のやり方でやった場合
export default function ListItem({
  listName = 'メニュー',
  listClass = 'baseClass',
  style,
}) {
  return (
    <>
      <li className={listClass} style={style}>
        {listName}
      </li>
    </>
  );
}

// 関数（コンポーネント）(props){}
// 記述量は多いが視覚的にわかりやすい

// 関数（コンポーネント）({listClass , listName}){}
// jsのように書ける

// ({ children })
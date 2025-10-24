import SectionImg from './../assets/sectionImg04.jpg';

export default function SectionItem({
  imgItem = SectionImg,
  imgAlt = '説明文',
  imgClass = 'scImgClass',
}) {
  return (
    <div
      style={{
        width: 300,
        height: 500,
        padding: 16,
        backgroundColor: '#e8edf8',
        textAlign: 'center',
        borderRadius: '50px',
      }}
    >
      <img src={imgItem} alt={imgAlt} className={imgClass} />
    </div>
  );
}

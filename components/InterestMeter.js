const LEVELS = [1, 2, 3, 4, 5];

export default function InterestMeter({ interest = 0, onChangeInterest }) {
  return (
    <div className="meter" role="group" aria-label={`관심도 ${interest}점`}>
      <span className="meter-label">관심도</span>
      {LEVELS.map((n) => (
        <button
          key={n}
          className={n <= interest ? 'meter-cell on' : 'meter-cell'}
          aria-label={`관심도 ${n}점`}
          onClick={() => onChangeInterest(n)}   // 누른 위치(n)를 부모에게 알려 준다
        />
      ))}
    </div>
  );
}

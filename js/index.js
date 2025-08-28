const form = document.getElementById('delusionForm');
const resultText = document.getElementById('resultText');
const resultModal = document.getElementById('resultModal');
const closeModal = document.getElementById('closeModal');

form.addEventListener('submit', function (e) {
e.preventDefault();

const data = new FormData(form);

const minAge = parseInt(data.get('min_age'));
const maxAge = parseInt(data.get('max_age'));
const heightFeet = parseFloat(data.get('height_feet'));
const heightCm = heightFeet * 30.48;
const races = data.getAll('race');
const education = data.get('education');
const income = parseInt(data.get('income'));
const excludeMarried = data.get('exclude_married') !== null;
const excludeObese = data.get('exclude_obese') !== null;

      if (races.length === 0) {
        alert("Please select at least one race preference.");
        return;
      }

      if (maxAge < minAge) {
        alert("Max age must be greater than or equal to Min age.");
        return;
      }

      let percentage = 100;

      const idealAgeRange = [25, 35];
      if (minAge > idealAgeRange[0]) percentage -= (minAge - idealAgeRange[0]) * 1.2;
      if (maxAge < idealAgeRange[1]) percentage -= (idealAgeRange[1] - maxAge) * 1.2;

      if (heightCm > 183) percentage -= (heightCm - 183) * 1.2;

      if (races.length < 5) percentage *= races.length / 5;

      const eduMap = { highschool: 1, bachelor: 0.8, master: 0.6, phd: 0.4 };
      percentage *= eduMap[education] || 1;

      if (income > 50000) percentage -= (income - 50000) / 1500;

      if (excludeMarried) percentage *= 0.6;
      if (excludeObese) percentage *= 0.7;

      percentage = Math.max(0.01, Math.min(percentage, 100)).toFixed(2);

      let catCount;
      if (percentage < 0.5) catCount = 5;
      else if (percentage < 2) catCount = 4;
      else if (percentage < 5) catCount = 3;
      else if (percentage < 10) catCount = 2;
      else catCount = 1;

      const catEmoji = '🐱';
      const cats = catEmoji.repeat(catCount);

      const delusionLevels = ['Probable but unrealistic','Mildly unrealistic','Delusional', 'Very Delusional', 'Hopelessly Delusional',]; 
      const delusionText = delusionLevels[catCount - 1];

      resultText.innerHTML = `<strong>${percentage}%</strong> chances of finding your dream man.<br/>Cat Rating: ${cats}<br/><strong>${delusionText}</strong>`;
      resultModal.classList.remove('hidden');
    });

    closeModal.addEventListener('click', () => {
      resultModal.classList.add('hidden');
    });

    resultModal.addEventListener('click', (e) => {
      if (e.target === resultModal) {
        resultModal.classList.add('hidden');
      }
    });

    const darkToggle = document.getElementById('darkToggle');
    darkToggle.addEventListener('change', function () {
      document.documentElement.classList.toggle('dark', this.checked);
    });
function compareVersions(v1, v2) {
  if (!(v1 !== undefined && v2 !== undefined)) return null;
  if (!(validString(v1) && validString(v2))) return null;

  v1 = v1.split('.');
  v2 = v2.split('.')
  let length = v1.length > v2.length ? v1.length : v2.length;

  for (let i = 0; i < length; i += 1) {
    let v1Num = Number(v1[i]) || 0
    let v2Num = Number(v2[i]) || 0

    if (v1Num > v2Num) return 1
    if (v1Num < v2Num) return -1

  }

  return 0;


}

function validString(version) {
  const regex = /^\d+(\.\d+)*$/;
  if (regex.test(version) && version[0] !== '.') return true;
  return false;
}


console.log(compareVersions('0.15.1', '0.13.2') === 1);
console.log(compareVersions('01.15.1', '0.13.2') === 1)
console.log(compareVersions('5.15.1', '0.13.2') === 1)
console.log(compareVersions('01.15.1', '13.2') === -1)
console.log(compareVersions('1.15.1', '1.15') === 1)
console.log(compareVersions('1.15.0', '1.15') === 0)
console.log(compareVersions('1', '13.2') === -1)
console.log(compareVersions('1.0', '1') === 0)
console.log(compareVersions('1.0.0.0', '1.0') === 0)
console.log(compareVersions('1.0.0.0', '1') === 0)
console.log(compareVersions('0.0.0.0', '0') === 0)
console.log(compareVersions('0.5a.1', '0') === null)
console.log(compareVersions('0.e.1', '0') === null)
console.log(compareVersions('0.e.1', '4.null.0') === null)
console.log(compareVersions('1..0', '1.0') === null)

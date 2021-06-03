/** Helper function to find the confirmation code from the given email message
 * @input email message as String
 * @returns confirmation code (or null if not found)
 */
const findConfirmationCode = (emailAsString) => {
  const codeLength = 9;
  const textPrecedingCode = "vahvistuskoodin ";

  console.log("Looking for confirmation code (length = %d) from the string: \n%s", codeLength, emailAsString);

  let codeStartIndex = emailAsString.indexOf(textPrecedingCode) + textPrecedingCode.length;
  let code = emailAsString.substring(codeStartIndex, codeStartIndex + codeLength);

  if (code !== undefined) {
    console.log("Returning code %s", code);
    return code;
  } else {
    console.log("Confirmation code not found");
    return null;
  }
};

module.exports = findConfirmationCode;

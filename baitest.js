const form = document.getElementById("contact-form");
const NameInput = document.getElementById("contactName");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbodyInput = document.getElementById("contact-tbody");

const showProfile = (profile) => {
  if (profile?.contactName && profile?.contact-phone && profile?.contact-email) {
    tbodyInput.innerHTML = ` tên:  ${profile.contactName} | số Đt:  ${profile.contact-phone} | email:  ${profile.contact-email}`;
    alert("đã thêm thành công ! ")
  } else {
    alert("chưa có thông tin cá nhân !")
    tbodyInput.innerHTML = "Chưa có thông tin cá nhân";
  }
};
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = NameInput.value.trim();
  const phone  = phoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!name || isNaN(phone) || phone < 0 || !email) {
    alert("Vui lòng nhập tên và tuổi hợp lệ!");
    return;
  }

  const profile = { name, phone, email };

  localStorage.setItem("myProfile", JSON.stringify(profile));
  showProfile(profile);

  NameInput.value = "";
  phoneInput.value = "";
  emailInput.value = "";
});

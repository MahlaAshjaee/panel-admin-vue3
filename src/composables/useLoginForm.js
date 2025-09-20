import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/auth";
import { useForm } from "vee-validate";
import * as yup from "yup";
import axios from "axios";

export function useLoginForm() {
  const router = useRouter();
  const authStore = useAuthStore();
  const loginError = ref("");
  const showPassword = ref(false);

  const schema = yup.object({
    phone: yup
      .string()
      .required("شماره موبایل الزامی است")
      .matches(/^09\d{9}$/, "شماره موبایل معتبر وارد کنید"),
    password: yup
      .string()
      .required("رمز عبور الزامی است")
      .min(6, "حداقل ۶ کاراکتر"),
  });

  const { handleSubmit, errors, defineField } = useForm({
    validationSchema: schema,
  });

  const [phone, phoneAttrs] = defineField("phone");
  const [password, passwordAttrs] = defineField("password");

  const onSubmit = handleSubmit(async (values) => {
    try {
      const formData = new FormData();
      formData.append("phone", values.phone);
      formData.append("password", values.password);

      const { data } = await axios.post(
        "https://test.padhosha.ir/api/login",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      authStore.setToken(data.token);
      authStore.setUser(data.user);
      localStorage.setItem("access_token", data.token);

      router.push("/dashboard");
    } catch (err) {
      loginError.value =
        err.response?.status === 401
          ? "شماره موبایل یا رمز عبور اشتباه است."
          : "خطایی در ارتباط با سرور رخ داد";
    }
  });

  return {
    phone,
    phoneAttrs,
    password,
    passwordAttrs,
    errors,
    loginError,
    showPassword,
    onSubmit,
  };
}

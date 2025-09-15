import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';
import { toast, ToastContainer } from 'react-toastify';
import { useNavigate } from 'react-router';


const Login = () => {
    
    const navigate = useNavigate ();

    const schema = z.object ({
      email: z.string().email ({message:"Email should include @ and ."}),
      password: z.string().min (5, {message: "Min length should be atleast 5 characters"}).regex (/[!@#$%^&*()]/, {message: "Password should include one special character" })
    });

   const {register, handleSubmit, formState: {errors}} = useForm ({
    resolver:zodResolver (schema)
   });

     const notify = () => toast ("Form has been submitted")


   const onSubmit = (data) => {
    localStorage.setItem("userData", true);
    localStorage.setItem("userData", JSON.stringify(data));
    notify();
    console.log(data);
    navigate ("/Home")
       
}

  return (
    <div >
       
        <div className=" min-h-screen flex items-center justify-center bg-black text-pink-500" > 
            
            <form  className="w-[390px] mx-auto p-8  rounded-lg  border border-pink-500 bg-black space-y-6 shadow-[0_0_20px_#ec4899,0_0_40px_#ec4899]" >
       <h2 className="text-3xl font-bold text-pink-500 text-center drop-shadow-[0_0_10px_#ec4899]"> LOGIN </h2>
       
       <label className="block text-md font-semibold text-pink-400"> Email </label>
       <input {...register ("email")}   className="block w-full text-white border border-pink-500 rounded-md px-4 py-2  shadow-[0_0_10px_#ec4899] focus:outline-none focus:ring-2 focus:ring-pink-500" />
       {errors.email && <p>{errors.email.message} </p>}

       <label  className="block text-md font-semibold text-pink-400"> Password </label>
       <input {...register ("password")} className="block w-full text-white border border-pink-500 rounded-md px-4 py-2  shadow-[0_0_10px_#ec4899] focus:outline-none focus:ring-2 focus:ring-pink-500" /> 
       {errors.password && <p>{errors.password.message}</p>}

       {/* <br /><input type="submit" class="w-full bg-pink-500 text-black font bold py-2 rounded-md hover:bg-pink-600 transition duration-300 shadow-[0_0_20px_#ec4899,0_0_30px_#ec4899]" /> */}
        <br /><button onClick={handleSubmit(onSubmit)} className="w-full bg-pink-500 text-black font bold py-2 rounded-md hover:bg-pink-600 transition duration-300 shadow-[0_0_20px_#ec4899,0_0_30px_#ec4899]" > Submit </button>

        <ToastContainer/>
      </form>
      </div>

    </div>
  )
}

export default Login
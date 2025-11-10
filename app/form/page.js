'use client';
import React, { useState, useMemo } from 'react';
import { ImagePlus } from 'lucide-react';
import SimpleTagInput from '../components/inputTagForm';

// Firebase imports
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default function Page() {
  const [studentName, setStudentName] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [fatherPhone, setFatherPhone] = useState('');
  const [motherName, setMotherName] = useState('');
  const [motherPhone, setMotherPhone] = useState('');
  const [currentAddress, setCurrentAddress] = useState('');
  const [currentPost, setCurrentPost] = useState('');
  const [currentThana, setCurrentThana] = useState('');
  const [currentDistrict, setCurrentDistrict] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [permanentPost, setPermanentPost] = useState('');
  const [permanentThana, setPermanentThana] = useState('');
  const [permanentDistrict, setPermanentDistrict] = useState('');
  const [guardian, setGuardian] = useState('');
  const [dob, setDob] = useState('');
  const [subjects, setSubjects] = useState('');
  const [admissionDate, setAdmissionDate] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [className, setClassName] = useState('');
  const [roll, setRoll] = useState('');
  const [section, setSection] = useState('');
  const [batchTime, setBatchTime] = useState('');
  const [batchType, setBatchType] = useState('');
  const [paymentType, setPaymentType] = useState('');
  const [fee, setFee] = useState(0);
  const [paid, setPaid] = useState(0);

  // Image state
  const [studentsProfileImage, setStudentsProfileImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploading, setUploading] = useState(false);

  const dueAmount = useMemo(() => Math.max(0, (Number(fee) || 0) - (Number(paid) || 0)), [fee, paid]);

  const inputClasses = 'w-full text-[#3b3939] placeholder-[#adb1ad] border focus:outline-none border-gray-300 rounded-md p-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition duration-300';

  const handleTagsChange = (newTags) => setSubjects(newTags);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setStudentsProfileImage(file);
    if (file) setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);
    try {
      let imageUrl = '';
      if (studentsProfileImage) {
        const formData = new FormData();
        formData.append('file', studentsProfileImage);
        formData.append('upload_preset', 'unsigned_preset'); 
        const res = await fetch(`https://api.cloudinary.com/v1_1/djhmewftd/image/upload`, { method: 'POST', body: formData });
        const data = await res.json();
        imageUrl = data.secure_url;
      }

      await addDoc(collection(db, "students"), {
        studentName, fatherName, fatherPhone, motherName, motherPhone,
        currentAddress, currentPost, currentThana, currentDistrict,
        permanentAddress, permanentPost, permanentThana, permanentDistrict,
        guardian, dob, subjects, admissionDate, schoolName,
        className, roll, section, batchTime, batchType, paymentType,
        fee: Number(fee), paid: Number(paid), due: dueAmount,
        studentsProfileImage: imageUrl, timestamp: new Date()
      });

      alert('Student data saved successfully!');
      setUploading(false);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert('Error saving data.');
      setUploading(false);
    }
  };

  return (
    <div className='flex justify-center w-full min-h-screen bg-gray-50 p-6'>
      <div className='relative w-full sm:w-full md:w-[90%] lg:w-[90%] xl:w-[80%] 2xl:2-[50%] min-h-full rounded-lg shadow-xl bg-[url(/logo.jpg)] bg-contain bg-center bg-no-repeat'>
        <div className="absolute inset-0 rounded-lg bg-white/95"></div>
        <div className='relative z-10 p-8'>
          {/* Header + Image Upload */}
          <div className='mb-6 flex items-center justify-between'>
            <div className='flex items-center gap-4'>
              <img src='logo.jpg' alt='Rihan Math Care Logo' className='w-16 h-16 rounded-full object-cover border border-gray-200'/>
              <h1 className='text-[#2c3e50] text-3xl font-extrabold tracking-tight'>
                <span className='italic font-[Dancing_Script,cursive]'>Rihan</span> Math Care
              </h1>
            </div>

            {/* --- Image Upload UI --- */}
            <div className='flex flex-col items-center w-60 border-2 border-[#19a7b94d] p-2 rounded-md shadow-md hover:shadow-lg transition'>
              <label className='flex items-center gap-2   text-[#043335d2]'>
                <ImagePlus size={20} />
                <span className='text-sm'>ছাত্র/ছাত্রীর ছবি</span>
              </label>
              <input type="file" accept="image/*" onChange={handleImageChange} className='mt-2 hover:underline text-blue-700 w-full cursor-pointer' />
              {imagePreview && (
                <img src={imagePreview} alt="preview" className='w-24 h-24 mt-2  object-cover border border-gray-200 rounded-md' />
              )}
            </div>
          </div>

          <hr className='border-t border-gray-300 w-full mt-2' />

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className='mt-8'>
              {/* শিক্ষার্থীর নাম */}
              <p className='text-[#043335d2] mb-1'>শিক্ষার্থীর নাম</p>
              <input type="text" className={inputClasses} placeholder='নাম লিখুন' value={studentName} onChange={(e)=>setStudentName(e.target.value)} />
              
              {/* পিতামাতার তথ্য */}
              <div className='mb-4'>
                <p className='text-[#043335d2] mb-1'>পিতার নাম ও ফোন নম্বর</p>
                <div className='flex gap-4'> 
                  <input type="text" className={inputClasses} placeholder='পিতার নাম' value={fatherName} onChange={(e)=>setFatherName(e.target.value)} />
                  <input type="tel" className={inputClasses} placeholder='ফোন নম্বর' value={fatherPhone} onChange={(e)=>setFatherPhone(e.target.value)} />
                </div>
              </div>

              <div className='mb-4'>
                <p className='text-[#043335d2] mb-1'>মাতার নাম ও ফোন নাম্বার</p>
                <div className='flex gap-4'> 
                  <input type="text" className={inputClasses} placeholder='মাতার নাম' value={motherName} onChange={(e)=>setMotherName(e.target.value)} />
                  <input type="tel" className={inputClasses} placeholder='ফোন নম্বর' value={motherPhone} onChange={(e)=>setMotherPhone(e.target.value)} />
                </div>
              </div>


                            {/* বর্তমান ঠিকানা */}
                            <p className='text-[#043335d2] mt-4 mb-1'>বর্তমান ঠিকানা(গ্রাম/মহল্লা)</p>
                            <input type="text" className={inputClasses} placeholder='ঠিকানা লিখুন' value={currentAddress} onChange={(e)=>setCurrentAddress(e.target.value)} />
                            <div className='flex gap-4 mt-2'>
                                <input type="text" className={inputClasses} placeholder='ডাকঘর' value={currentPost} onChange={(e)=>setCurrentPost(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='থানা' value={currentThana} onChange={(e)=>setCurrentThana(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='জেলা' value={currentDistrict} onChange={(e)=>setCurrentDistrict(e.target.value)} />
                            </div>

                            {/* স্থায়ী ঠিকানা */}
                            <p className='text-[#043335d2] mt-4 mb-1'>স্থায়ী ঠিকানা(গ্রাম/মহল্লা)</p>
                            <input type="text" className={inputClasses} placeholder='ঠিকানা লিখুন' value={permanentAddress} onChange={(e)=>setPermanentAddress(e.target.value)} />
                            <div className='flex gap-4 mt-2'>
                                <input type="text" className={inputClasses} placeholder='ডাকঘর' value={permanentPost} onChange={(e)=>setPermanentPost(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='থানা' value={permanentThana} onChange={(e)=>setPermanentThana(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='জেলা' value={permanentDistrict} onChange={(e)=>setPermanentDistrict(e.target.value)} />
                            </div>

                            {/* অভিভাবক */}
                            <p className='text-[#043335d2] mt-4 mb-1'>পিতা মাতার অনুপস্থিতিতে অভিভাবকের নাম ও ঠিকানা</p>
                            <input type="text" className={inputClasses} placeholder='নাম ও ঠিকানা লিখুন' value={guardian} onChange={(e)=>setGuardian(e.target.value)} />

                            {/* জন্ম তারিখ ও ভর্তি তারিখ */}
                            <div className='flex gap-4 mt-4'>
                                <div className='w-1/2'>
                                    <p className='text-[#043335d2] mb-1'>জন্ম তারিখ</p>
                                    <input type="date" className={inputClasses} value={dob} onChange={(e)=>setDob(e.target.value)} />
                                </div>
                                <div className='w-1/2'>
                                    <p className='text-[#043335d2] mb-1'>ভর্তি তারিখ</p>
                                    <input type="date" className={inputClasses} value={admissionDate} onChange={(e)=>setAdmissionDate(e.target.value)} />
                                </div>
                            </div>

                            {/* অধ্যায়নরত প্রতিষ্ঠান */}
                            <p className='text-[#043335d2] mt-4 mb-1'>অধ্যায়নরত শিক্ষাপ্রতিষ্ঠানের নাম</p>
                            <input type="text" className={inputClasses} placeholder='নাম ও ঠিকানা লিখুন' value={schoolName} onChange={(e)=>setSchoolName(e.target.value)} />

                            {/* শ্রেণী, রোল, বিভাগ */}
                            <div className='flex gap-4 mt-2'>
                                <input type="text" className={inputClasses} placeholder='শ্রেণী' value={className} onChange={(e)=>setClassName(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='রোল' value={roll} onChange={(e)=>setRoll(e.target.value)} />
                                <input type="text" className={inputClasses} placeholder='বিভাগ' value={section} onChange={(e)=>setSection(e.target.value)} />
                            </div>
              <div className='w-full -mx-62 mt-4'> 
                <SimpleTagInput onTagsChange={handleTagsChange} /> 
              </div>

              <div className='flex gap-4 mt-2'>
                <input type="text" className={inputClasses} placeholder='ব্যাচের সময়' value={batchTime} onChange={(e)=>setBatchTime(e.target.value)} />
                <select className={inputClasses} value={batchType} onChange={(e)=>setBatchType(e.target.value)}>
                  <option value="">ব্যাচ</option>
                  <option value="class">ক্লাস</option>
                  <option value="exam">এক্সাম</option>
                  <option value="both">ক্লাস ও এক্সাম</option>
                </select>
              </div>

              {/* Payment */}
              <div className='flex gap-3 mt-4'>
                <select className={inputClasses} value={paymentType} onChange={(e)=>setPaymentType(e.target.value)}>
                  <option value="">পেমেন্টের ধরন</option>
                  <option value="monthly">মাসিক</option>
                  <option value="6month">৬ মাস ভিত্তিক কোর্স</option>
                  <option value="yearly">বছর ভিত্তিক কোর্স</option>
                </select>
                <input type="number" className={inputClasses} placeholder='মোট ফি' value={fee} onChange={(e)=>setFee(e.target.value)} />
                <input type="number" className={inputClasses} placeholder='প্রদত্ত ফি' value={paid} onChange={(e)=>setPaid(e.target.value)} />
                <div className='w-full border border-gray-300 rounded-md p-2 text-red-600 font-bold bg-gray-100 flex items-center h-[42px]'>{dueAmount} ৳</div>
              </div>
            </div>

            <button type="submit" disabled={uploading} className='bg-green-500 w-full rounded-[5px] mt-10 h-14 text-2xl text-white font-bold hover:text-[26px] hover:bg-green-600 transition duration-300'>
              {uploading ? 'Uploading...' : 'Submit'}
            </button>
          </form>

          <p className='text-[#bbb8b8] text-[13px] mt-5'>Made By ❤ Alamin</p>
        </div>
      </div>
    </div>
  );
}

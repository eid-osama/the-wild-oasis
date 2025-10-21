import {useForm} from "react-hook-form"

import Input from "../../ui/Input";
import Form from "../../ui/Form";
import Button from "../../ui/Button";
import FileInput from "../../ui/FileInput";
import Textarea from "../../ui/Textarea";
import FormRow from "../../ui/FormRow";

import { useCreateCabin } from "./useCreateCabin";
import { useEditCabin } from "./useEditCabin";

function CreateCabinForm({cabinToEdit = {},onCloseModal}) {
  const {isCreating,createCabin} = useCreateCabin()  
  const {isEditing,editCabin} = useEditCabin(
    
  )  
  const {id:editId,...editValues} = cabinToEdit
  const isEditSession = Boolean(editId)
  const {register,handleSubmit,reset,getValues,formState} = useForm({
    defaultValues: isEditSession  ? editValues : {}
  })
  const {errors} = formState
  
  const isWorking = isCreating || isEditing

  function onSubmit(data){
    const image = typeof data.image === "string" ? data.image : data.image[0] 
    if(isEditSession)
      editCabin({newCabinDate:{...data,image},id:editId},{onSuccess:()=> {reset()
    onCloseModal?.()}})
    else createCabin({...data,image: image},{onSuccess:()=> {reset()
      onCloseModal?.()
    }})
  }
  function onError(errors){
    console.log(errors);
  }

  return (
    <Form onSubmit={handleSubmit(onSubmit,onError)} type={onCloseModal ? "modal":"regular"}>
      <FormRow label="Cabin name" error={errors?.name?.message}>
        <Input type="text" id="name" {...register("name",{required:"this field is required"})}  disabled={isWorking}/>
      </FormRow>
      <FormRow label="Maximum capacity" error={errors?.maxCapacity?.message}>
        <Input type="number" id="maxCapacity" {...register("maxCapacity",
          {required:"this field is required",
            min:{
              value:1,
              message:"Capacity shoulde be at least 1"
            }
          })}  disabled={isWorking}/>
      </FormRow>
      <FormRow label="Regular price" error={errors?.regularPrice?.message}>
        <Input type="number" id="regularPrice" {...register("regularPrice",{required:"this field is required",
          min:{
              value:100,
              message:"Price shoulde be at least 100"
            }
        })}  disabled={isWorking}/>
      </FormRow>
      <FormRow label="Discount" error={errors?.discount?.message}>
        <Input type="number" id="discount" defaultValue={0} {...register("discount",{
          validate: value => Number(value) <= Number(getValues().regularPrice) || "discount should be less than the price"
        })}  disabled={isWorking}/>
      </FormRow>
      <FormRow label="Description for website" error={errors?.description?.message}>
        <Textarea type="number" id="description" disabled={isWorking} defaultValue="" {...register("description",{required:"this field is required"})} />
      </FormRow>
      <FormRow label="Cabin photo" error={errors?.image?.message}>
        <FileInput id="image" accept="image/*"  {...register("image",{required: isEditSession? false:"this field is required"})} />
      </FormRow>

      <FormRow>
        {/* type is an HTML attribute! */}
        <Button variation="secondary" size="medium" type="reset" onClick={()=>onCloseModal?.()}>
          Cancel
        </Button>
        <Button variation="primary" size="medium" disabled={isWorking}>{isEditSession ? "Edit cabin":"Create new cabin"}</Button>
      </FormRow>
    </Form>
  );
}

export default CreateCabinForm;

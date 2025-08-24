"use client";
import { addProdTodb } from "@/actions";
import {
  Button,
  Dialog,
  DropdownMenu,
  Flex,
  Text,
  TextField,
} from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

function AddProdbtn() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  const handleAddProd = async () => {
    const parsePrice = Number.parseFloat(price);
    const obj = {
      title,
      desc,
      price: parsePrice,
      category,
      image_url: imageUrl,
    };

    const req = await fetch("http://localhost:3000/api/products", {
      method: "DELETE",
      body: JSON.stringify(obj),
    });
    const x = await req.json();
    console.log(x);

    // const res = await addProdTodb(obj);
    // if (res.success) {
    //   alert("prod added");
    //   router.refresh();
    // } else {
    //   alert(":/");
    // }
  };

  return (
    <div>
      <Dialog.Root>
        <Dialog.Trigger>
          <Button>Add Product</Button>
        </Dialog.Trigger>

        <Dialog.Content maxWidth="450px">
          <Dialog.Title>Edit profile</Dialog.Title>
          <Dialog.Description size="2" mb="4">
            Make changes to your profile.
          </Dialog.Description>

          <Flex direction="column" gap="3">
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Title
              </Text>
              <TextField.Root
                placeholder="Enter your full title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Description
              </Text>
              <TextField.Root
                placeholder="Enter your Desc.."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </label>
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Price
              </Text>
              <TextField.Root
                placeholder="Enter your price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </label>
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Category
              </Text>
              <TextField.Root
                placeholder="Enter your cat.."
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </label>
            <label>
              <Text as="div" size="2" mb="1" weight="bold">
                Image Url :
              </Text>
              <TextField.Root
                placeholder="Enter your full title"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </label>
          </Flex>

          <Flex gap="3" mt="4" justify="end">
            <Dialog.Close>
              <Button variant="soft" color="gray">
                Cancel
              </Button>
            </Dialog.Close>
            <Dialog.Close>
              <Button onClick={handleAddProd}>Save</Button>
            </Dialog.Close>
          </Flex>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  );
}

export default AddProdbtn;

import prisma from "../lib/prisma.js";

export const getSiswa = async (req, res) => {
  try {
    const respone = await prisma.datasiswa.findMany();
    res.status(200).json(respone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getSiswaById = async (req, res) => {
  try {
    const respone = await prisma.datasiswa.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });
    res.status(200).json(respone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const createSiswa = async (req, res) => {
  const { kode, nama, alamat, tanggal, jurusan } = req.body;
  try {
    const respone = await prisma.datasiswa.create({
      data: {
        kode,
        nama,
        alamat,
        tanggal,
        jurusan,
      },
    });
    res.status(200).json(respone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateSiswa = async (req, res) => {
  const { kode, nama, alamat, tanggal, jurusan } = req.body;
  try {
    const respone = await prisma.datasiswa.update({
      where: {
        id: Number(req.params.id),
      },
      data: {
        kode,
        nama,
        alamat,
        tanggal,
        jurusan,
      },
    });
    res.status(200).json(respone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteSiswa = async (req, res) => {
  try {
    const respone = await prisma.datasiswa.delete({
      where: {
        id: Number(req.params.id),
      },
    });
    res.status(200).json(respone);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

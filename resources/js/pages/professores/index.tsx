import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { usePage, router } from "@inertiajs/react";
import { Card } from "@/components/ui/card";
import { Head } from '@inertiajs/react';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { index as professores } from '@/routes/professores';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import React, { useState } from 'react';

interface Professor {
    id: number;
    colegio_id: number;
    first_name: string;
    last_name: string;
    subject: string;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Professores',
        href: professores().url,
    },
];

const emptyForm = { first_name: '', last_name: '', subject: ''};
type FormState = typeof emptyForm & {id?: number};

export default function Professores() {
    const { professores } = usePage<{ professores?: Professor[]}>().props;
    const listProfessores = professores ?? [];

    const [open, setOpen] = useState(false);
    const [form, setForm] = useState<FormState>(emptyForm);
    const [isEdit, setIsEdit] = useState(false);

    const handleOpenAdd = () => {
        setForm(emptyForm);
        setIsEdit(false);
        setOpen(true);
    };

    const handleOpenEdit = (professor: Professor) => {
        setForm({
            id: professor.id,
            first_name: professor.first_name,
            last_name: professor.last_name,
            subject: professor.subject,
        });
        setIsEdit(true);
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
        setForm(emptyForm);
        setIsEdit(false);
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((f) => ({...f, [e.target.name]: e.target.value}));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(isEdit && form.id){
            router.put(`/professores/${form.id}`, form, {
                onSuccess: handleClose,
                onError: (error: React.ErrorInfo) => {
                    console.log(error);
                }
            })
        } else{
            router.post(`/professores`, form, {
                onSuccess: handleClose,
            })
        }
    }

    const handleDelete = (id: number) => {
        if(window.confirm('Você deseja realmente deltar esse professor?')){
            router.delete(`/professores/${id}`);
        }
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Card className='p-6 mt-6'>
                <div className='flex items-center justify-between mb-4'>
                    <h1 className='text-2xl font-bold'> Professores</h1><Button onClick={handleOpenAdd}>Adicionar Professor</Button>
                </div>
                <div className='overflow-x-auto'/>
                <table className='min-w-full border text-sm rounded-lg'>
                    <thead className='bg-gray-100 dark:bg-neutral-800'>
                        <tr>
                            <th className="px-4 py-2 text-left font-semibold">
                                ID
                            </th>
                            <th className="px-4 py-2 text-left font-semibold">
                                Primeiro Nome
                            </th>
                            <th className="px-4 py-2 text-left font-semibold">
                                Último Nome
                            </th>
                            <th className="px-4 py-2 text-left font-semibold">
                                Subject
                            </th>
                            <th className="px-4 py-2 text-left font-semibold">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            listProfessores.map((professor: Professor) => (
                                <tr key={professor.id} className='border-b last:border-0 hover:bg-gray-50 dark:hover:bg-neutral-700'>
                                    <td className='px-4 py-2'>{professor.id}</td>
                                    <td className='px-4 py-2'>{professor.first_name}</td>
                                    <td className='px-4 py-2'>{professor.last_name}</td>
                                    <td className='px-4 py-2'>{professor.subject}</td>
                                    <td className='px-4 py-2 space-x-2'>
                                        <Button size={"sm"} variant={"outline"} onClick={() => handleOpenEdit(professor)}>Editar</Button>
                                        <Button size={"sm"} variant={"destructive"} onClick={() => handleDelete(professor.id)}>Deletar</Button>
                                    </td>
                                </tr>
                            ))
                        }
                        <tr></tr>
                    </tbody>
                </table>
            </Card>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {
                                isEdit ? 'Atualizar professor' : 'Cadastrar professor'
                            }
                        </DialogTitle>
                        <DialogDescription/>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className='space-y-4'>
                        <div>
                            <Label htmlFor='first_name'>Primeiro Nome</Label>
                            <Input id='first_name' name='first_name' value={form.first_name} onChange={handleChange} required/>
                        </div>
                        <div>
                            <Label htmlFor='last_name'>Último Nome</Label>
                            <Input id='last_name' name='last_name' value={form.last_name} onChange={handleChange} required/>
                        </div>
                        <div>
                            <Label htmlFor='subject'>Subject</Label>
                            <Input id='subject' name='subject' value={form.subject} onChange={handleChange} required/>
                        </div>
                        <div className="flex justify-end gap-3">
                            <Button type='button' variant={"outline"} onClick={handleClose}>Cancelar</Button>
                            <Button type='submit' variant={"outline"}>
                                {
                                    isEdit ? 'Atualizar' : 'Cadastrar'
                                }
                            </Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}

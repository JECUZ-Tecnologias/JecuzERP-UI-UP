export const EmployeeMapper = {
  // Converte dados do Backend para o formato do formulário de Dados Pessoais
  toPersonalForm: (data: any) => {
    return {
      ...data,
      firstName: data.firstName || data.fullName?.split(' ')[0] || '',
      lastName:
        data.lastName || data.fullName?.split(' ').slice(1).join(' ') || '',
      fullName:
        data.fullName ||
        `${data.firstName || ''} ${data.lastName || ''}`.trim(),
      birthDate: data.birthDate,
      gender: data.gender,

      addressId: data.addressId ? Number(data.addressId) : null,
      placeOfBirthId: data.placeOfBirthId ? Number(data.placeOfBirthId) : null,
      birthPlaceId: data.placeOfBirthId ? Number(data.placeOfBirthId) : null, // (Campo duplicado no form)
      otherCitizenshipId: data.otherCitizenshipId
        ? Number(data.otherCitizenshipId)
        : null, // Nacionalidade
      maritalStatusId: data.maritalStatusId
        ? Number(data.maritalStatusId)
        : null,
      academicInstitutionId: data.academicInstitutionId
        ? Number(data.academicInstitutionId)
        : null,
      academicLevelId: data.academicLevelId
        ? Number(data.academicLevelId)
        : null,

      fatherName: data.fatherName,
      motherName: data.motherName,
    };
  },

  // Converte os valores brutos do formulário pessoal de volta para o modelo da API (PersonModel)
  toPayload: (formValues: any, originalEmployee: any) => {
    // Removemos todos os campos extras do formulário que não existem no PersonModel
    // e também os campos de documentos que são tratados à parte.
    const {
      document_type,
      documentNumber,
      documentIssuance,
      documentIssueDate,
      documentExpireDate,
      documentPlaceIssuance,
      documentSignature,
      documentFormat,
      documentSize,
      documentData,
      document_file_blob,
      firstName,
      birthPlaceId,
      countryOriginId,
      countryOrigin_id,
      cityFormationId,
      dependent_children,
      academicInstitutionName,
      ...cleanedData
    } = formValues;

    return {
      ...originalEmployee,
      ...cleanedData, // Espalha os dados que têm os nomes exatos (email, phone, height, etc.)

      // Mapeamentos específicos garantindo os tipos do PersonModel
      fullName:
        `${formValues.firstName || ''} ${formValues.lastName || ''}`.trim(),
      lastName: formValues.lastName,
      gender: formValues.gender,
      birthDate: formValues.birthDate, // O modelo aceita string, manter "YYYY-MM-DD" que vem do form
      nif: formValues.nif,

      // Conversão rigorosa para números ou null, conforme exige o modelo
      placeOfBirthId: formValues.placeOfBirthId
        ? Number(formValues.placeOfBirthId)
        : null,
      otherCitizenshipId: formValues.otherCitizenshipId
        ? Number(formValues.otherCitizenshipId)
        : null,
      addressId: formValues.addressId ? Number(formValues.addressId) : null,
      maritalStatusId: formValues.maritalStatusId
        ? Number(formValues.maritalStatusId)
        : null,
      academicInstitutionId: formValues.academicInstitutionId
        ? Number(formValues.academicInstitutionId)
        : null,
      academicLevelId: formValues.academicLevelId
        ? Number(formValues.academicLevelId)
        : null,

      // Campos de texto que não podem ser null
      fatherName: formValues.fatherName || '',
      motherName: formValues.motherName || '',
    };
  },

  // 1. CARREGAR PARA O ECRÃ (Preenche o formulário ao editar)
  toPayrollForm: (data: any) => {
    const formatDateForHTML = (dateString: string | null | undefined) => {
      if (!dateString) return null;
      if (dateString.includes('T')) {
        return dateString.split('T')[0];
      }
      return dateString.substring(0, 10);
    };

    return {
      ...data,
      startDate: formatDateForHTML(data.startDate),
      endDate: formatDateForHTML(data.endDate),
    };
  },

  // 2. ENVIAR PARA A API (Guarda no Banco de Dados)
  toPayrollPayload: (formValues: any) => {
    // Esta função pega no YYYY-MM-DD do HTML e transforma em ISO
    const formatToISO = (dateString: string | null | undefined) => {
      if (!dateString) return undefined;
      return new Date(dateString).toISOString();
    };

    return {
      ...formValues,
      categoryLevelId: formValues.categoryLevelId
        ? Number(formValues.categoryLevelId)
        : undefined,
      companyId: formValues.companyId ? Number(formValues.companyId) : 1,
      contractTypeId: formValues.contractTypeId
        ? Number(formValues.contractTypeId)
        : undefined,
      renewalTypeId: formValues.renewalTypeId
        ? Number(formValues.renewalTypeId)
        : undefined,
      baseSalary: formValues.baseSalary
        ? Number(formValues.baseSalary)
        : undefined,
      startDate: formatToISO(formValues.startDate),
      endDate: formatToISO(formValues.endDate),
    };
  },

  // 2. ENVIAR PARA A API (Guarda no Banco de Dados)
  toWordPayload: (formValues: any) => {
    // Esta função pega no YYYY-MM-DD do HTML e transforma em ISO
    const formatToISO = (dateString: string | null | undefined) => {
      if (!dateString) return undefined;
      return new Date(dateString).toISOString();
    };

    return {
      ...formValues,
      employeeTypeId: formValues.employeeTypeId
        ? Number(formValues.employeeTypeId)
        : null,
      branchId: formValues.branchId ? Number(formValues.branchId) : null,
      bankId: formValues.bankId ? String(formValues.bankId) : null,
      nif: formValues.nif || '',
      iban: formValues.iban || '',
      jobRoleId: formValues.jobRoleId ? Number(formValues.jobRoleId) : null,
      categoryLevelId: formValues.categoryLevelId
        ? Number(formValues.categoryLevelId)
        : null,
      statusId: formValues.statusId ? Number(formValues.statusId) : null,
      admissionDate: formatToISO(formValues.admissionDate),
      terminationDate: formatToISO(formValues.terminationDate),
    };
  },

  // Converte dados do Backend para o formulário de Dados de Trabalho
  toWorkForm: (data: any) => {
    // Função auxiliar para extrair apenas a parte "yyyy-MM-dd" da data
    const formatDate = (dateString: string | null | undefined) => {
      if (!dateString) return null;
      // Pega a primeira parte antes do 'T'
      return dateString.includes('T') ? dateString.split('T')[0] : dateString;
    };

    return {
      ...data,
      employeeTypeId: data.employeeTypeId ? Number(data.employeeTypeId) : null,
      branchId: data.branchId ? Number(data.branchId) : null,
      bankId: data.bankId ? String(data.bankId) : null, // O form control parece esperar string para bankId
      nif: data.nif || '',
      iban: data.iban || '',
      jobRoleId: data.jobRoleId ? Number(data.jobRoleId) : null,
      categoryLevelId: data.categoryLevelId
        ? Number(data.categoryLevelId)
        : null,
      statusId: data.statusId ? Number(data.statusId) : null,
      admissionDate: formatDate(data.admissionDate),
      terminationDate: formatDate(data.terminationDate),
    };
  },

  toExperiencePayload: (formValues: any) => {
    const experiences = formValues.professional_experience || [];

    return experiences.map((exp: any) => ({
      ...exp,
      companyName: exp.companyName || undefined,
      cityId: exp.cityId ? Number(exp.cityId) : undefined,
      roleDescription: exp.roleDescription || undefined,
      startDate: exp.startDate || undefined,
      endDate: exp.endDate || undefined,
    }));
  },
};

package com.felix.login.dto

import com.felix.login.model.Role
import jakarta.validation.constraints.Email
import jakarta.validation.constraints.NotBlank
import jakarta.validation.constraints.Size

data class LoginRequest(
    @field:NotBlank(message = "Email é obrigatório")
    @field:Email(message = "Email inválido")
    val email: String,

    @field:NotBlank(message = "Senha é obrigatória")
    val password: String
)

data class RegisterRequest(
    @field:NotBlank(message = "Nome é obrigatório")
    @field:Size(min = 2, max = 100, message = "Nome deve ter entre 2 e 100 caracteres")
    val name: String,

    @field:NotBlank(message = "Email é obrigatório")
    @field:Email(message = "Email inválido")
    val email: String,

    @field:NotBlank(message = "Senha é obrigatória")
    @field:Size(min = 6, max = 100, message = "Senha deve ter no mínimo 6 caracteres")
    val password: String
)

data class AuthResponse(
    val token: String,
    val user: UserResponse
)

data class UserResponse(
    val id: Long,
    val name: String,
    val email: String,
    val avatarUrl: String?,
    val role: Role,
    val provider: String
)

data class UpdateProfileRequest(
    @field:NotBlank(message = "Nome é obrigatório")
    @field:Size(min = 2, max = 100, message = "Nome deve ter entre 2 e 100 caracteres")
    val name: String,

    val avatarUrl: String? = null
)

data class ChangePasswordRequest(
    @field:NotBlank(message = "Senha atual é obrigatória")
    val currentPassword: String,

    @field:NotBlank(message = "Nova senha é obrigatória")
    @field:Size(min = 6, max = 100, message = "Nova senha deve ter no mínimo 6 caracteres")
    val newPassword: String
)

data class ForgotPasswordRequest(
    @field:NotBlank(message = "Email é obrigatório")
    @field:Email(message = "Email inválido")
    val email: String
)

data class ResetPasswordRequest(
    @field:NotBlank(message = "Token é obrigatório")
    val token: String,

    @field:NotBlank(message = "Nova senha é obrigatória")
    @field:Size(min = 6, max = 100, message = "Nova senha deve ter no mínimo 6 caracteres")
    val newPassword: String
)

data class MessageResponse(
    val message: String
)

data class ErrorResponse(
    val error: String,
    val message: String,
    val status: Int
)

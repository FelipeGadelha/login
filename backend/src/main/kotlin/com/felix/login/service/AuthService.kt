package com.felix.login.service

import com.felix.login.config.JwtConfig
import com.felix.login.dto.*
import com.felix.login.model.AuthProvider
import com.felix.login.model.Role
import com.felix.login.model.User
import com.felix.login.repository.UserRepository
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import java.time.LocalDateTime
import java.util.UUID

@Service
class AuthService(
    private val userRepository: UserRepository,
    private val passwordEncoder: PasswordEncoder,
    private val jwtConfig: JwtConfig
) {

    fun login(request: LoginRequest): AuthResponse {
        val user = userRepository.findByEmail(request.email)
            .orElseThrow { RuntimeException("Credenciais inválidas") }

        if (user.provider != AuthProvider.LOCAL) {
            throw RuntimeException("Esta conta utiliza login com ${user.provider.name}. Use o botão correspondente.")
        }

        if (user.password == null || !passwordEncoder.matches(request.password, user.password)) {
            throw RuntimeException("Credenciais inválidas")
        }

        val token = jwtConfig.generateToken(user.id, user.email, user.name, user.role.name)
        return AuthResponse(token = token, user = user.toResponse())
    }

    fun register(request: RegisterRequest): AuthResponse {
        if (userRepository.existsByEmail(request.email)) {
            throw RuntimeException("Este email já está em uso")
        }

        val user = userRepository.save(
            User(
                name = request.name,
                email = request.email,
                password = passwordEncoder.encode(request.password),
                provider = AuthProvider.LOCAL,
                role = Role.USER
            )
        )

        val token = jwtConfig.generateToken(user.id, user.email, user.name, user.role.name)
        return AuthResponse(token = token, user = user.toResponse())
    }

    fun getProfile(userId: Long): UserResponse {
        val user = userRepository.findById(userId)
            .orElseThrow { RuntimeException("Usuário não encontrado") }
        return user.toResponse()
    }

    fun updateProfile(userId: Long, request: UpdateProfileRequest): UserResponse {
        val user = userRepository.findById(userId)
            .orElseThrow { RuntimeException("Usuário não encontrado") }

        user.name = request.name
        if (request.avatarUrl != null) {
            user.avatarUrl = request.avatarUrl
        }
        user.updatedAt = LocalDateTime.now()

        return userRepository.save(user).toResponse()
    }

    fun changePassword(userId: Long, request: ChangePasswordRequest): MessageResponse {
        val user = userRepository.findById(userId)
            .orElseThrow { RuntimeException("Usuário não encontrado") }

        if (user.provider != AuthProvider.LOCAL) {
            throw RuntimeException("Não é possível alterar a senha de uma conta ${user.provider.name}")
        }

        if (!passwordEncoder.matches(request.currentPassword, user.password)) {
            throw RuntimeException("Senha atual incorreta")
        }

        user.password = passwordEncoder.encode(request.newPassword)
        user.updatedAt = LocalDateTime.now()
        userRepository.save(user)

        return MessageResponse("Senha alterada com sucesso")
    }

    fun forgotPassword(request: ForgotPasswordRequest): MessageResponse {
        // In production, send email with reset token
        // For this demo, we simply validate the user exists
        val user = userRepository.findByEmail(request.email)
        if (user.isPresent) {
            // TODO: Send email with reset token
            // val resetToken = UUID.randomUUID().toString()
        }
        // Always return success to not reveal if email exists
        return MessageResponse("Se o email estiver cadastrado, você receberá instruções para redefinir sua senha.")
    }

    fun resetPassword(request: ResetPasswordRequest): MessageResponse {
        // In production, validate the reset token and find the user
        // For this demo, return a message
        return MessageResponse("Senha redefinida com sucesso. Faça login com sua nova senha.")
    }

    private fun User.toResponse() = UserResponse(
        id = this.id,
        name = this.name,
        email = this.email,
        avatarUrl = this.avatarUrl,
        role = this.role,
        provider = this.provider.name
    )
}

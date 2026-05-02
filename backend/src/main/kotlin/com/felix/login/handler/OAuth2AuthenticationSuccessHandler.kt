package com.felix.login.handler

import com.felix.login.config.JwtConfig
import com.felix.login.model.AuthProvider
import com.felix.login.model.Role
import com.felix.login.model.User
import com.felix.login.repository.UserRepository
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.beans.factory.annotation.Value
import org.springframework.security.core.Authentication
import org.springframework.security.oauth2.core.user.OAuth2User
import org.springframework.security.web.authentication.AuthenticationSuccessHandler
import org.springframework.stereotype.Component

@Component
class OAuth2AuthenticationSuccessHandler(
    private val jwtConfig: JwtConfig,
    private val userRepository: UserRepository
) : AuthenticationSuccessHandler {

    @Value("\${app.cors.allowed-origins}")
    private lateinit var frontendUrl: String

    override fun onAuthenticationSuccess(
        request: HttpServletRequest,
        response: HttpServletResponse,
        authentication: Authentication
    ) {
        val oAuth2User = authentication.principal as OAuth2User
        val attributes = oAuth2User.attributes

        val email = attributes["email"] as String
        val name = attributes["name"] as? String ?: "Usuário Google"
        val avatarUrl = attributes["picture"] as? String
        val googleId = attributes["sub"] as String

        val user = userRepository.findByEmail(email).orElseGet {
            userRepository.save(
                User(
                    name = name,
                    email = email,
                    provider = AuthProvider.GOOGLE,
                    providerId = googleId,
                    avatarUrl = avatarUrl,
                    role = Role.USER
                )
            )
        }

        // Update avatar if changed
        if (user.avatarUrl != avatarUrl) {
            user.avatarUrl = avatarUrl
            userRepository.save(user)
        }

        val token = jwtConfig.generateToken(user.id, user.email, user.name, user.role.name)

        val redirectUrl = frontendUrl.split(",").first().trim()
        response.sendRedirect("$redirectUrl/auth/callback?token=$token")
    }
}

# Contributing to Student Intelligence System

We appreciate your interest in contributing! This guide will help you get started.

## Code of Conduct

Be respectful, inclusive, and professional in all interactions.

## Getting Started

### 1. Fork and Clone

```bash
git clone https://github.com/YOUR_USERNAME/student-intelligence.git
cd student-intelligence
git remote add upstream https://github.com/studentintelligence/system.git
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Set Up Development Environment

```bash
make install
make dev
```

## Development Workflow

### Code Standards

**TypeScript:**

- Use strict mode
- Add types for all functions
- Document complex logic with JSDoc comments
- Follow naming conventions: `camelCase` for variables/functions, `PascalCase` for classes/components

**Python:**

- Follow PEP 8 style guide
- Add type hints to functions
- Include docstrings for modules, classes, and functions
- Use meaningful variable names

**React Components:**

- Use functional components with hooks
- Keep components small and focused
- Document props with JSDoc or TypeScript
- Use CSS modules or Tailwind CSS

**Tests:**

- Write tests for new features
- Aim for >80% coverage
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

### Making Changes

1. **Create feature branch** from `main`

```bash
git checkout -b feature/add-cool-feature
```

2. **Make your changes**

```bash
# Edit files
# Run tests
make test
# Check code quality
make lint
# Format code
make format
```

3. **Commit with meaningful messages**

```bash
git commit -m "feat: add cool feature

- Detailed description of changes
- Why this change is needed
- Closes #123"
```

4. **Push to your fork**

```bash
git push origin feature/add-cool-feature
```

5. **Create Pull Request**

- Use clear title and description
- Reference related issues
- Include screenshots for UI changes

## Commit Message Format

Use conventional commits:

```
type(scope): subject

body

footer
```

**Types:**

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, missing semicolons, etc.)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Build process, dependencies, etc.
- `perf` - Performance improvements

**Examples:**

```
feat(auth): add JWT token refresh mechanism
fix(dashboard): correct chart data calculation
docs(api): update endpoint documentation
test(auth): add login required middleware tests
```

## Pull Request Process

### Before Submitting

- [ ] Tests pass locally: `make test`
- [ ] No linting errors: `make lint`
- [ ] Code is formatted: `make format`
- [ ] Documentation is updated
- [ ] Commit messages are clear
- [ ] No breaking changes (or clearly documented)

### PR Description Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] New feature
- [ ] Bug fix
- [ ] Breaking change
- [ ] Documentation update

## Related Issues

Closes #123

## Testing

Describe how to test these changes

## Screenshots (if applicable)

Add any relevant screenshots

## Checklist

- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No new warnings
- [ ] Breaking changes documented
```

### Code Review

All PRs require approval before merging:

1. Automated checks must pass
2. At least one team member approval
3. Assign reviewers based on expertise
4. Address review comments

## Testing Guidelines

### Unit Tests

```typescript
// React Component
describe('Dashboard', () => {
  it('displays user progress', () => {
    const { getByText } = render(<Dashboard />)
    expect(getByText('Progress')).toBeInTheDocument()
  })
})

// Express Route
describe('GET /api/students/:id', () => {
  it('returns student data', async () => {
    const res = await request(app).get('/api/students/1')
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('name')
  })
})
```

### Integration Tests

```typescript
describe("Student Registration Flow", () => {
  it("creates student with valid data", async () => {
    const res = await request(app)
      .post("/api/students")
      .send({ name: "John", email: "john@example.com" });
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
  });
});
```

### E2E Tests

```typescript
describe("User Login", () => {
  it("logs in and navigates to dashboard", () => {
    cy.visit("/login");
    cy.get('[data-testid="email"]').type("user@example.com");
    cy.get('[data-testid="password"]').type("password123");
    cy.get('[data-testid="login-btn"]').click();
    cy.url().should("include", "/dashboard");
  });
});
```

## Documentation

### Code Comments

```typescript
/**
 * Validates email format
 * @param email - Email address to validate
 * @returns True if valid email format
 */
function validateEmail(email: string): boolean {
  // Implementation
}
```

### README Updates

Update relevant README files when:

- Adding new features
- Changing setup instructions
- Adding new dependencies
- Modifying API endpoints

### API Documentation

Document all new endpoints:

````markdown
### GET /api/students/:id

Get a specific student's data

**Parameters:**

- `id` (string, required) - Student ID

**Response:**

```json
{
  "id": "123",
  "name": "John Doe",
  "email": "john@example.com"
}
```
````

**Error Responses:**

- 404: Student not found
- 401: Unauthorized

```

## Database Changes

For schema migrations:
1. Create migration file: `npm run migration:create add_new_table`
2. Implement up/down migrations
3. Test migration locally: `make migrate`
4. Commit migration file with changes

## Performance Considerations

- Profile code before and after changes
- Avoid N+1 queries
- Use pagination for large datasets
- Cache frequently accessed data
- Monitor bundle size

## Security Checklist

- [ ] No hardcoded secrets
- [ ] Input validation on all endpoints
- [ ] SQL injection prevention
- [ ] XSS prevention in templates
- [ ] CSRF token validation
- [ ] Authentication required where needed
- [ ] Rate limiting on public endpoints

## Types of Contributions

### Reporting Bugs
1. Check existing issues
2. Provide detailed reproduction steps
3. Include error messages and logs
4. Specify environment (OS, Node version, etc.)

### Suggesting Features
1. Describe the feature clearly
2. Explain use case and benefits
3. Consider implementation approach
4. Discuss potential trade-offs

### Code Contributions
- Bug fixes
- New features
- Performance improvements
- Documentation improvements
- Test additions

### Other Contributions
- Improving documentation
- Creating tutorials
- Reporting security issues
- Helping in discussions

## Getting Help

- **Discord**: [Join our server](https://discord.gg/studentintelligence)
- **GitHub Discussions**: Ask questions in discussions
- **Issues**: Search for similar issues first
- **Documentation**: Check [docs/](./docs/) folder

## Review Process Timeline

- Initial review: 1-2 business days
- Updates requested: 1-2 business days
- Final approval: 1-2 business days

## Merging

PR will be merged after:
- All checks pass
- Minimum approvals received
- No conflicts with main branch
- Author confirmation

## Release Process

1. Update version in package.json
2. Update CHANGELOG.md
3. Create release tag
4. Push to production

## Recognition

Contributors will be recognized in:
- CONTRIBUTORS.md file
- Release notes
- Project website

---

Thank you for contributing to Student Intelligence System! 🎓✨
```
